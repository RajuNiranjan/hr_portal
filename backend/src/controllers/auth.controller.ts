import { Request, Response } from 'express';
import { UserModel } from '../models/user.model';
import jwt from 'jsonwebtoken'
import {
  genAccessToken,
  genRefreshToken,
  hashPassword,
  verifyPassword,
} from '../utils/helper';
import { envConfig } from '../utils/env_config';

export const registerController = async (req: Request, res: Response) => {
  try {
    const { email, username, password, role } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser)
      return res
        .status(400)
        .json({ message: 'User already registered, try to login.' });

    const hashedPassword =  hashPassword(password);

    const user = new UserModel({
      email,
      username,
      role,
      password: hashedPassword,
    });

    await user.save();

    return res.status(201).json({ message: 'User registered successfully.' });
  } catch (error) {
    console.error('Register Error:', error);
    return res.status(500).json({ message: 'Server error during registration.' });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user)
      return res
        .status(404)
        .json({ message: 'User not found, please register first.' });

    const isValid = await verifyPassword(password, user.password)
    if (!isValid)
      return res.status(401).json({ message: 'Invalid credentials.' });

    const access_token = genAccessToken({ id: user._id, role: user.role });
    const refresh_token = genRefreshToken({ id: user._id });

    res.cookie('refresh_token', refresh_token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: 'User login successful.',
      access_token,
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({ message: 'Server error during login.' });
  }
};




export const refreshTokenController = async (req: Request, res: Response) => {
  // console.log(req.cookies.refresh_token)
  try {
    const refreshToken = req.cookies.refresh_token;
    if (!refreshToken)
      return res.status(401).json({ message: 'Refresh token missing.' });

    const decoded = jwt.verify(
      refreshToken,
      envConfig.JWT_REFRESH_SECRET as string
    ) as { id: string };

    const user = await UserModel.findById(decoded.id);
    if (!user)
      return res.status(404).json({ message: 'User not found.' });

    const access_token = genAccessToken({ id: user._id, role: user.role });

    const new_refresh_token = genRefreshToken({ id: user._id });

    res.cookie('refresh_token', new_refresh_token, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      access_token,
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    console.error('Refresh Token Error:', error);
    return res.status(403).json({ message: 'Invalid or expired refresh token.' });
  }
};
