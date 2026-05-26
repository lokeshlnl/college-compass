import bcrypt from "bcryptjs";
import { authRepository } from "@/repositories/auth.repository";
import { LoginInput, SignupInput } from "@/lib/validators";
import { signToken, verifyToken } from "@/lib/jwt";
import { AppError } from "@/lib/error";

export class AuthService {
  async register(data: SignupInput) {
    const existingUser = await authRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new AppError("Email is already registered", 400);
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await authRepository.createUser({
      ...data,
      passwordHash,
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return { user, token };
  }

  async login(data: LoginInput) {
    const user = await authRepository.findUserByEmail(data.email);
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };

    return { user: userResponse, token };
  }

  async getCurrentUser(token: string) {
    const payload = verifyToken(token);
    if (!payload) {
      throw new AppError("Invalid or expired session token", 401);
    }

    const user = await authRepository.findUserById(payload.userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  }
}

export const authService = new AuthService();
