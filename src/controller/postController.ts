import prisma from "../config/db";
import { Request, Response } from "express";

export const createPost = async (req: Request, res: Response) => {
  const { user_id, title, description } = req.body;

  const newPost = await prisma.post.create({
    data: {
      user_id: Number(user_id),
      title,
      description,
    },
  });
  return res.json({
    status: 200,
    data: newPost,
    message: "post Created Successfully",
  });
};

export const getPosts = async (req: Request, res: Response) => {
  const posts = await prisma.post.findMany({
    include: {
      comment: {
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
  return res.json({ status: 200, data: posts });
};

export const getPostById = async (req: Request, res: Response) => {
  const postId = Number(req.params.id);

  const post = await prisma.post.findFirst({
    where: {
      id: Number(postId),
    },
  });
  return res.json({ status: 200, data: post });
};

export const deletePost = async (req: Request, res: Response) => {
  const postId = req.params.id;

  await prisma.post.delete({
    where: {
      id: Number(postId),
    },
  });

  return res.json({ status: 200, message: "Post deleted successfully" });
};
