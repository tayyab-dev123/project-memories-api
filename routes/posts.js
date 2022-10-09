import express from "express";
import {
  getPosts,
  createPost,
  deletePost,
  updatePost,
  likePost,
  getPostsBySearch,
  getPostById,
} from "../controllers/posts.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/search", getPostsBySearch);
router.get("/:id", getPostById);

router.post("/", auth, createPost);

router.patch("/:postId", auth, updatePost);
router.patch("/:postId/like", auth, likePost);

router.delete("/:postId", auth, deletePost);

export { router as postRoutes };
