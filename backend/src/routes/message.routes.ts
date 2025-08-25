import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middlewares";
import { mongoIdPathValidator } from "../validators/mongoId.validator";
import { validate } from "../validators/validate";
import {
  deleteMessage,
  getAllMessages,
  sendMessage,
} from "../controllers/message.controller";
import { messagesValidator } from "../validators/messages.validator";
import { upload } from "../middlewares/multer.middlwares";
import { markMessageAsSeen } from "../controllers/message.controller";
const router = Router();

// verify the jwt token with the verifyJWT middleware for all comming request at this route
router.use(verifyJWT);

router
  .route("/:chatId")
  .get(mongoIdPathValidator("chatId"), validate, getAllMessages)

  .post(
    mongoIdPathValidator("chatId"),
    messagesValidator(),
    validate,
    upload.fields([{ name: "attachments", maxCount: 5 }]),
    sendMessage
  );

router
  .route("/:messageId")
  .delete(mongoIdPathValidator("messageId"), validate, deleteMessage);

  router.patch(
  "/seen/:messageId",
  mongoIdPathValidator("messageId"),
  validate,
  markMessageAsSeen
);

export default router;
