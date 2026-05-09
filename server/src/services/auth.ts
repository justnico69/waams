import type { LoginInput, RegisterInput } from '@waams/shared';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from "../config/prisma.js";


//REGISTER
export const registerUser = async (data: Omit<RegisterInput, 'confirmPassword'>) => {

  const existingUser = await prisma.user.findUnique({
    where: { email: data.email }
  });

  if (existingUser) {
    throw new Error('Email already in use');
  }

  const hashedPassword = await bcrypt.hash(data.password, 10)

  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      password: hashedPassword,

    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
    }
  })

  return user;
}


//LOGIN
export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: data.email }
  });
  if (!user) {
    throw new Error('Invalid email or password')
  }
  const isPasswordValid = await bcrypt.compare(data.password, user.password)

  if (!isPasswordValid) {
    throw new Error('Invalid email or password')
  }
  const jwtsecret = process.env.JWT_SECRET as string;
  const token = jwt.sign(
    { userId: user.id },
    jwtsecret,
    { expiresIn: '7d' }
  );
  if (!jwtsecret) {
    throw new Error("JWT_SECRET is undefined in the env variables.")
  }


  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  };
};
