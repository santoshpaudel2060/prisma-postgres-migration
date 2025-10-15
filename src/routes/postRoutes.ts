import { Router } from "express";
import {
  createPost,
  getPosts,
  deletePost,
  getPostById,
} from "../controller/postController";

const router = Router();

router.post("/", createPost);
router.get("/", getPosts);
router.delete("/:id", deletePost);
router.get("/:id", getPostById);

export default router;
