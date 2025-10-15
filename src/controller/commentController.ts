import prisma from "../config/db";
import { Request, Response } from "express";

export const createComment = async (req: Request, res: Response) => {
  const { post_id, user_id, comment } = req.body;

  // increase the comment counter
  await prisma.post.update({
    where: {
      id: Number(post_id),
    },
    data: {
      comment_count: {
        increment: 1,
      },
    },
  });

  const newComment = await prisma.comment.create({
    data: {
      post_id: Number(post_id),
      user_id: Number(user_id),
      comment,
    },
  });
  return res.json({
    status: 200,
    data: newComment,
    message: "Comment Created Successfully",
  });
};

export const getComments = async (req: Request, res: Response) => {
  const comments = await prisma.comment.findMany({
    include: {
      post: {
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
  return res.json({ status: 200, data: comments });
};

export const getCommentById = async (req: Request, res: Response) => {
  const comment_id = Number(req.params.id);

  const comment = await prisma.comment.findFirst({
    where: {
      id: String(comment_id),
    },
  });
  return res.json({ status: 200, data: comment });
};

export const deleteComment = async (req: Request, res: Response) => {
  const commentId = req.params.id;
  const { post_id } = req.body;

  // decrease the comment counter
  await prisma.post.update({
    where: {
      id: Number(post_id),
    },
    data: {
      comment_count: {
        decrement: 1,
      },
    },
  });

  await prisma.comment.delete({
    where: {
      id: String(commentId),
    },
  });

  return res.json({ status: 200, message: "Post deleted successfully" });
};
