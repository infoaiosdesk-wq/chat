import React, { useEffect, useRef, useState } from "react";
import { saveAs } from "file-saver";
import mime from "mime-types";
import trashicon from '../../src/assets/svgs/trashicon.svg'
import copyicon from '../../src/assets/svgs/copyicon.svg'
import {
  BiSearch,
  BsThreeDotsVertical,
  FaFile,
  FiImage,
  ImEnlarge2,
  IoMdAttach,
  IoMdSend,
  IoVideocamOutline,
  MdArrowBackIos,
  MdDeleteOutline,
  PiDownloadSimpleBold,
  RxCross2,
} from "../assets";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";
import moment from "moment";
import Loading from "./Loading";
import { getOpponentParticipant, limitChar } from "../utils";
import OutsideClickHandler from "react-outside-click-handler";
import { useConnectWebRtc } from "../context/WebRtcContext";
import ViewImage from "./ViewImage";
import { use } from "react";
import { IoCallOutline } from "react-icons/io5";

const MessageCont = ({ isOwnMessage, isGroupChat, message }) => {
  const { deleteChatMessage } = useChat();
  const [showMessageMenu, setShowMessageMenu] = useState(false);
  const [isOpenView, setIsOpenView] = useState(false);
  const [currentImageUrl, setCurrentImageUrl] = useState("");
  const { user } = useAuth();

  const handleEnlargeClick = (url) => {
    setCurrentImageUrl(url);
    setIsOpenView(true);
  };
  return (
    <div className={`w-auto flex my-2`}>
      <div
        className={`flex ${isOwnMessage ? "max-w-[50%] md:max-w-[85%] ml-auto " : "mr-auto"
          }`}
      >
        {/* max-w-full w-auto  */}
        <div
          className={`flex flex-col max-w-[100%] w-auto overflow-visible font-roboto justify-center relative dark:bg-opacity-20 dark:bg-primary min-w-[120px] text-wrap bg-backgroundLight3 p-3 md:p-1 py-1 rounded-xl ${isOwnMessage ? "rounded-br-none bg-background_chat_card1 bubble-tail-bottom-right" : "rounded-bl-none bg-background_chat_card2 bubble-tail-bottom-left"
            } mb-5 ${isOwnMessage ? "order-2" : "order-1"}`}
        >
          {message.attachments?.length ? (
            <div className="flex gap-1 flex-wrap">
              {message.attachments?.map((file) => (
                <div className="flex flex-col">
                  <div>
                    {(() => {
                      const fileExtension = file.url
                        .split("/")
                        .pop()
                        .toLowerCase()
                        .split(".")
                        .pop();
                      const isImage = [
                        "jpg",
                        "jpeg",
                        "png",
                        "webp",
                        "gif",
                        "svg",
                      ].includes(fileExtension);

                      if (isImage) {
                        return (
                          <img
                            src={file.url}
                            loading="lazy"
                            className={`${message.attachments?.length > 1
                              ? "size-44"
                              : "size-72 md:size-60"
                              } object-cover rounded-md`}
                          />
                        );
                      } else {
                        return (
                          <div className="flex flex-col items-center justify-center">
                            <FaFile className="text-3xl text-slate-400" />
                            <p>
                              {limitChar(file.url.split("/").pop(), 10)}.
                              {fileExtension}
                            </p>
                          </div>
                        );
                      }
                    })()}

                    {isOpenView && (
                      <ViewImage
                        openView={isOpenView}
                        setOpenView={setIsOpenView}
                        imageUrl={currentImageUrl}
                      />
                    )}
                  </div>
                  <div className="flex justify-between items-center mt-3 rounded-sm">
                    <div
                      className="cursor-pointer"
                      onClick={() => handleEnlargeClick(file.url)}
                    >
                      <ImEnlarge2 className="dark:text-text_light_primary" />
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => {
                        saveAs(file.url, file.url.split("/").slice(-1));
                      }}
                    >
                      <PiDownloadSimpleBold className="text-xl dark:text-text_light_primary" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            ""
          )}
          <p className="break-words whitespace-pre-wrap p-2 md:p-2 text-base md:text-md text-slate-900 dark:text-slate-100">
            {message.content}
          </p>

      <div className="flex items-center gap-1 text-xs text-slate-500 absolute bottom-0 right-3">
  <span className="text-[10px]">
    {moment(message.createdAt).fromNow(true)} ago
  </span>

  {/* ✅ सिर्फ अपनी messages पर ticks */}
  {isOwnMessage && (
    <span className="ml-1 text-[12px] flex items-center">
      {message.status === "sent" && (
        <BsCheck className="text-gray-400" />
      )}
      {message.status === "delivered" && (
        <BsCheckAll className="text-gray-400" />
      )}
      {message.status === "seen" && (
        <BsCheckAll className="text-blue-500" />
      )}
    </span>
  )}
</div>

        </div>
        <div className="relative cursor-pointer text-md text-slate-500 hover:text-slate-800 dark:hover:text-slate-300">
          <OutsideClickHandler onOutsideClick={() => setShowMessageMenu(false)}>
            <BsThreeDotsVertical
              onClick={() => setShowMessageMenu(!showMessageMenu)}
              className="text-xl"
            />
            {showMessageMenu && (
              <div className="text-gray-700 flex flex-col justify-center items-start bg-backgroundLight2 dark:bg-backgroundDark2 p-3 text-sm rounded-lg absolute top-6 -left-24 shadow-lg z-50 min-w-[100px]">
                <p
                  onClick={() => {
                    navigator.clipboard.writeText(message.content);
                    setShowMessageMenu(false);
                  }}
                  className="flex items-center gap-2 mb-2 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-lg cursor-pointer transition-all"
                >
                  <img src={copyicon} alt="Copy" className="w-4 h-4" />
                  Copy
                </p>

                {user._id === message?.sender._id && (
                  <p
                    onClick={() => deleteChatMessage(message._id)}
                    className="flex items-center gap-2 hover:text-red-500 hover:bg-red-500 hover:bg-opacity-10 p-2 rounded-lg cursor-pointer transition-all"
                  >
                    <img src={trashicon} alt="Delete" className="font-helveticaLight delete-icon-chat-menu w-4 h-4 hover:text-red-500" />
                    Delete
                  </p>
                )}
              </div>
            )}
          </OutsideClickHandler>
        </div>
      </div>
    </div>
  );
};


export default function ChatsSection() {
  const {
    messages,
    currentSelectedChat,
    loadingMessages,
    message,
    setMessage,
    sendChatMessage,
    attachments,
    setAttachments,
    removeFileFromAttachments,
    deleteUserChat,
    setIsChatSelected,
  } = useChat();
  const { user } = useAuth();

  const handleVoiceCallButtonClick = async () => {
    if (opponentParticipant?._id) {
      setTargetUserId(opponentParticipant._id);
      // Optionally: setCallType("audio") if you support both audio/video
    }
  };


  const opponentParticipant = getOpponentParticipant(
    currentSelectedChat.current?.participants,
    user._id
  );

  const opponentUsername = opponentParticipant?.username;
  const opponentProfilePictureUrl = opponentParticipant?.avatarUrl;

  const scrollToBottomRef = new useRef();

  const scrollToBottom = () => {
    scrollToBottomRef.current?.scrollIntoView();
  };

  const { handleCall, setTargetUserId, targetUserId } = useConnectWebRtc();

  const handleCallButtonClick = async () => {
    if (opponentParticipant?._id) {
      setTargetUserId(opponentParticipant?._id);
    }
  };

  // handle call only if the target user id is available
  useEffect(() => {
    if (targetUserId) {
      handleCall();
    }
  }, [targetUserId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  

  return (
    <div className="overflow-y-hidden">
      <div className="flex w-full items-center bg-backgroundLight2 justify-between p-2 md:p-4 shadow-sm md:shadow-xl ">
        <div className="flex gap-3 items-center ">
          <div onClick={() => setIsChatSelected(false)}>
            {" "}
            <MdArrowBackIos className="hidden md:block dark:text-white text-2xl" />{" "}
          </div>
          {currentSelectedChat.current.isGroupChat ? (
            <div className="w-10 bg-black relative h-10 flex-shrink-0 flex justify-start items-center flex-nowrap mr-3">4
              {currentSelectedChat.current.participants
                .slice(0, 3)
                .map((participant, i) => {
                  return (
                    <img
                      key={participant._id}
                      src={participant.avatarUrl}
                      className={`w-10 h-10 border-white rounded-full absolute outline outline-3 outline-black ${i === 0
                        ? "left-0 z-30"
                        : i === 1
                          ? "left-2 z-20"
                          : i === 2
                            ? "left-4 z-10"
                            : ""
                        }`}
                    />
                  );
                })}
            </div>
          ) : (
            <img
              className="profile-pic-chatsection size-10 rounded-full object-cover"
              src={opponentProfilePictureUrl}
              alt=""
              loading="lazy"
            />
          )}

          {/* <img
            className="size-12 rounded-full object-cover"
            src={opponentProfilePictureUrl}
            alt=""
          /> */}
          <div>
            <h3 className="font-md text-lg md:text-md text-slate-800 dark:text-white">
              {currentSelectedChat.current?.isGroupChat
                ? currentSelectedChat.current.name
                : opponentUsername}
            </h3>
            {!currentSelectedChat.current?.isGroupChat && user?.description && (
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {user.description}
              </p>
            )}
          </div>
        </div>

        <div className="text-xl flex gap-3 text-slate-800 dark:text-slate-100 ">
          <div className="cursor-pointer p-2 text-2xl rounded-full hover:bg-black hover:bg-opacity-10">
            {!currentSelectedChat.current?.isGroupChat && (
              <IoCallOutline onClick={handleVoiceCallButtonClick} />
            )}
          </div>

          <div className="cursor-pointer p-2 text-2xl rounded-full hover:bg-black hover:bg-opacity-10">
            {!currentSelectedChat.current?.isGroupChat && (
              <IoVideocamOutline onClick={handleCallButtonClick} />
            )}
          </div>
          <div className="cursor-pointer p-2 text-2xl rounded-full hover:bg-black hover:bg-opacity-10">
            <BiSearch />
          </div>
          {/* <div className="cursor-pointer">
            <IoCallOutline />
          </div>
        */}
          <div className="cursor-pointer text-red-500 rounded-full hover:bg-red-500 hover:bg-opacity-10 text-2xl p-2">
            {currentSelectedChat.current?.admin.toString() === user._id ? (
              <MdDeleteOutline
                onClick={() => deleteUserChat(currentSelectedChat.current?._id)}
              />
            ) : (
              ""
            )}
          </div>
        </div>
      </div>

      <div className="chat-msg-cont relative overflow-auto px-4 md:px-2 w-full h-[calc(100vh-180px)] md:h-[calc(100vh-260px)] ">
        {loadingMessages ? (
          <div className=" h-full w-full flex items-center justify-center">
            <Loading />
          </div>
        ) : !messages?.length ? (
          <div className="h-full w-full flex items-center justify-center">
            <h1 className="text-2xl text-slate-400 dark:text-slate-500">
              No Messages Yet...
            </h1>
          </div>
        ) : (
          <>
            {messages?.map((msg) => (
              <MessageCont
                key={msg._id}
                isOwnMessage={msg.sender?._id === user?._id}
                isGroupChatMessage={currentSelectedChat.current?.isGroupChat}
                message={msg}
              />
            ))}
            <div ref={scrollToBottomRef} />
          </>
        )}
      </div>
      {!!attachments.length && (
        <div className="showAttachmentFiles absolute bottom-24 grid grid-cols-5 gap-2 ">
          {attachments?.map((file, index) => (
            <div
              key={index}
              className="px-2 bg-slate-900 bg-opacity-50 rounded-md flex flex-col items-center"
            >
              <div className="text-red-500 w-full ">
                <RxCross2
                  className="float-right text-2xl cursor-pointer"
                  onClick={() => removeFileFromAttachments(index)}
                />
              </div>
              {file.type.startsWith("image/") ? (
                <img
                  className="w-full h-auto object-cover"
                  src={URL.createObjectURL(file)}
                  alt=""
                />
              ) : (
                <div className="flex flex-col gap-2 my-5 items-center">
                  <FaFile className="text-3xl text-white" />
                  <p className="text-xs text-slate-400 dark:text-white">
                    {file.name}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="h-[60px] w-[95%] caret-primary float-center rounded-full md:h-auto border-t shadow-sm dark:border-slate-500 ml-5 dark:dark-upper-cont-shadow bg-white flex items-center justify-center p-6 md:p-2 ">

        <div className="flex items-center space-x-2 md:space-x-2 cursor-pointer">
          <div className=" p-2 text-2xl rounded-full hover:bg-black hover:bg-opacity-10 ">
            <label htmlFor="imageAttach" className="cursor-pointer">
              {/* */}
              <FiImage className="text-black text-2xl md:text-md hover:text-primary_hover" />
            </label>
            <input
              type="file"
              accept="image/*"
              id="imageAttach"
              hidden
              value=""
              max={5}
              multiple
              onChange={(e) => setAttachments([...e.target.files])}
            />
          </div>
          {/* // future version  */}
          <div className=" p-2 text-2xl rounded-full hover:bg-black hover:bg-opacity-10 ">
            <label htmlFor="fileAttach" className="cursor-pointer">
              <IoMdAttach className="text-black text-xl hover:text-primary_hover" />
            </label>
            <input
              type="file"
              id="fileAttach"
              hidden
              value=""
              max={5}
              multiple
              onChange={(e) => setAttachments([...e.target.files])}
            />
          </div>
        </div>

        <div className="flex-1 mr-4 md:mr-2">
          <input
            type="text"
            placeholder="Enter Message..."
            className="w-full h-full px-4 py-2 md:p-2 md:text-sm rounded-lg dark:bg-slate-600 border border-transparent bg-backgroundLight3 focus:outline-none dark:text-white text-black "
            onKeyDown={(e) => {
              if (e.key === "Enter") sendChatMessage();
            }}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-2 md:space-x-2 cursor-pointer">

          <button
            disabled={!message && !attachments.length}
            onClick={sendChatMessage}
            className="bg-[#1daa61cc] hover:bg-[#1daa61ab] transition-colors px-3 py-3 md:px-3 md:py-1 rounded-full text-white cursor-pointer"
          >
            <IoMdSend className="text-xl" />
          </button>
        </div>
      </div>
    </div>
  );
}
