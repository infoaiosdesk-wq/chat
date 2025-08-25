import { ProtectedRequest } from "../types/app-request";
import {
  AuthFailureError,
  BadRequestError,
  InternalError,
  NotFoundError,
} from "../core/ApiError";
import { SuccessMsgResponse, SuccessResponse } from "../core/ApiResponse";
import { Response } from "express";
import { Types } from "mongoose";
import chatRepo from "../database/repositories/chatRepo";
import messageRepo from "../database/repositories/messageRepo";
import asyncHandler from "../helpers/asyncHandler";
import {
  getLocalFilePath,
  getStaticFilePath,
  removeLocalFile,
} from "../helpers/utils";
import { emitSocketEvent } from "../socket";
import { ChatEventEnum } from "../constants";

export const getAllMessages = asyncHandler(
  async (req: ProtectedRequest, res: Response) => {
    const { chatId } = req.params;
    const currentUser = req.user;

    const selectedChat = await chatRepo.getChatByChatId(
      new Types.ObjectId(chatId)
    );

    if (!selectedChat) {
      throw new NotFoundError("No chat found to retrieve messages");
    }

    // Corrected logic: if user NOT in participants, throw error
    if (!selectedChat.participants?.some(
      (participantId) => participantId.toString() === currentUser?._id.toString()
    )) {
      throw new AuthFailureError("You don't own the chat!");
    }

    const messages = await messageRepo.getAllMessagesAggregated(
      new Types.ObjectId(chatId)
    );

    if (!messages) {
      throw new InternalError("Error while retrieving messages");
    }

    return new SuccessResponse("Messages retrieved successfully", messages).send(res);
  }
);

export const sendMessage = asyncHandler(
  async (req: ProtectedRequest, res: Response) => {
    const { content } = req.body;
    const { chatId } = req.params;

    const currentUserId = req.user?._id;

    if (!chatId) {
      throw new BadRequestError("No chat id provided");
    }

    // Support for optional attachments array (Multer)
    const files = (req.files as { attachments?: Express.Multer.File[] }) || {};
    const attachments = files.attachments || [];

    if (!content && attachments.length === 0) {
      throw new BadRequestError("No content or attachments provided");
    }

    const selectedChat = await chatRepo.getChatByChatId(
      new Types.ObjectId(chatId)
    );

    if (!selectedChat) {
      throw new NotFoundError("No chat found");
    }

    const attachmentFiles = attachments.map((attachment) => ({
      url: getStaticFilePath(attachment.filename),
      localPath: getLocalFilePath(attachment.filename),
    }));

    const message = await messageRepo.createMessage(
      new Types.ObjectId(currentUserId),
      new Types.ObjectId(chatId),
      content || "",
      attachmentFiles
    );

    await chatRepo.updateChatFields(new Types.ObjectId(chatId), {
      lastMessage: message._id,
    });

    const structuredMessage = await messageRepo.getStructuredMessages(message._id);

    if (!structuredMessage.length) {
      throw new InternalError("Error creating message: " + message._id);
    }

    selectedChat.participants.forEach((participantId: Types.ObjectId) => {
      if (participantId.toString() === currentUserId.toString()) return;

      emitSocketEvent(
        req,
        participantId.toString(),
        ChatEventEnum.MESSAGE_RECEIVED_EVENT,
        structuredMessage[0]
      );
    });

    return new SuccessResponse("Message sent successfully", structuredMessage[0]).send(res);
  }
);

export const deleteMessage = asyncHandler(
  async (req: ProtectedRequest, res: Response) => {
    const { messageId } = req.params;
    const currentUserId = req.user?._id;

    if (!messageId) {
      throw new BadRequestError("No message id provided");
    }

    const existingMessage = await messageRepo.getMessageById(
      new Types.ObjectId(messageId)
    );

    if (!existingMessage) {
      throw new BadRequestError("Invalid message id, message not found");
    }

    const existingChat = await chatRepo.getChatByChatId(existingMessage.chat);

    if (!existingChat) {
      throw new InternalError("Internal Error: chat not found");
    }

    if (
      !existingChat.participants.some(
        (participantId) => participantId.toString() === currentUserId.toString()
      )
    ) {
      throw new AuthFailureError("You don't own the message");
    }

    if (existingMessage.sender.toString() !== currentUserId.toString()) {
      throw new AuthFailureError("You don't own the message");
    }

    if (existingMessage.attachments?.length) {
      existingMessage.attachments.forEach(({ localPath }) => {
        removeLocalFile(localPath);
      });
    }

    const deletedMsg = await messageRepo.deleteMessageById(existingMessage._id);

    if (!deletedMsg) {
      throw new InternalError("Internal Error: Couldn't delete message");
    }

    // Update last message if needed
    if (
      existingChat.lastMessage?.toString() === existingMessage._id.toString()
    ) {
      const lastMessage = await messageRepo.getLastMessage(existingChat._id);

      await chatRepo.updateChatFields(existingChat._id, {
        lastMessage: lastMessage?._id || null,
      });
    }

    existingChat.participants.forEach((participantId: Types.ObjectId) => {
      if (participantId.toString() === currentUserId.toString()) return;

      emitSocketEvent(
        req,
        participantId.toString(),
        ChatEventEnum.MESSAGE_DELETE_EVENT,
        {
          messageId: existingMessage._id,
        }
      );
    });

    return new SuccessMsgResponse("Message deleted successfully").send(res);
  }
);

export const markMessageAsSeen = asyncHandler(
  async (req: ProtectedRequest, res: Response) => {
    const { messageId } = req.params;
    const userId = req.user?._id;

    if (!messageId) {
      throw new BadRequestError("No message id provided");
    }

    const message = await messageRepo.getMessageById(new Types.ObjectId(messageId));
    if (!message) {
      throw new NotFoundError("Message not found");
    }

    const hasSeen = message.seenBy.some(
      (seenUserId) => seenUserId.toString() === userId.toString()
    );

    if (!hasSeen) {
      // ✅ अब .save() की जगह repo का update function use होगा
      await messageRepo.updateMessageFields(
        new Types.ObjectId(messageId),
        { $addToSet: { seenBy: userId } }
      );

      if (message.sender.toString() !== userId.toString()) {
        emitSocketEvent(
          req,
          message.sender.toString(),
          ChatEventEnum.MESSAGE_SEEN_EVENT,
          {
            messageId: message._id,
            seenBy: userId,
          }
        );
      }
    }

    return new SuccessMsgResponse("Message marked as seen").send(res);
  }
);


