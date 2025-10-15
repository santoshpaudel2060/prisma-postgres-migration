import { Router } from "express";
import {
  createComment,
  getCommentById,
  getComments,
  deleteComment,
} from "../controller/commentController";

const router = Router();

router.post("/", createComment);
router.get("/", getComments);
router.delete("/:id", deleteComment);
router.get("/:id", getCommentById);

export default router;
