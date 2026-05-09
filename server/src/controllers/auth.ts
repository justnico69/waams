import { Request, Response } from 'express';
import * as authService from '../services/auth.js';

//REGISTER
export const register = async (req: Request, res: Response): Promise<void> => {
  try {

    const { email, password, name, } = req.body;

    const newUser = await authService.registerUser({ email, password, name });

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: newUser
    });

  } catch (error: any) {
    if (error.message === 'Email already in use') {
      res.status(409).json({ status: 'error', message: error.message });
      return;
    }
    console.error('Registration Error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

//LOGIN
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser({ email, password })

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: result
    })
  }
  catch (error: any) {
    if (error.message === 'Invalid email or password') {
      res.status(401).json({
        status: 'failed',
        message: error.message
      });
      return;
    }
    console.error('Login Error: ', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' })
  }
}