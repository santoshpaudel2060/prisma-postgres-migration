import prisma from "../config/db.js";
import bcrypt from "bcryptjs";
import type { Request, Response } from "express";

interface CreateUserBody {
  name: string;
  email: string;
  password: string;
}

export const createUser = async (
  req: Request<{}, {}, CreateUserBody>,
  res: Response
) => {
  try {
    const { name, email, password } = req.body;

    const findUser = await prisma.user.findUnique({
      where: { email },
    });

    if (findUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    return res.status(200).json({
      data: newUser,
      message: "User Created successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// update user

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, password } = req.body;
  await prisma.user.update({
    where: {
      id: Number(id),
    },
    data: {
      name,
      email,
      password,
    },
  });
  return res.json({ status: 200, message: "User Updated Successfully" });
};

export const fetchUsers = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      post: {
        select: {
          title: true,
          description: true,
          comment_count: true,
        },
      },
    },
  });

  return res.json({ status: 200, data: users });
};

export const getUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const user = await prisma.user.findFirst({
    where: {
      id: Number(userId),
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
  return res.json({ status: 200, data: user });
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  await prisma.user.delete({
    where: {
      id: Number(id),
    },
  });
  return res.json({ status: 200, message: "user deleted successfully" });
};
