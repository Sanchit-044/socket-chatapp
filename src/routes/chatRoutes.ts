import { Router } from "express";
import { getMessages } from "../controllers/chatController";

const router = Router();

router.get("/", getMessages);

export default router;
