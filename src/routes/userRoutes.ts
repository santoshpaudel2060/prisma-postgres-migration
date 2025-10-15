import { Router } from "express";
import {
  createUser,
  updateUser,
  fetchUsers,
  getUser,
  deleteUser,
} from "../controller/userController.js";
const router = Router();

router.post("/", createUser);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

router.get("/", fetchUsers);

export default router;
