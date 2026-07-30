import { Request, Response } from 'express';
import { userService } from '../services/userService.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';

export const authController = {
  register: async (req: Request, res: Response) => {
    try {
      const { email, password, name } = req.body;
      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Email, password, and name are required.' });
      }
      const result = await userService.register(email, password, name);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Registration failed.' });
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
      }
      const result = await userService.login(email, password);
      res.json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message || 'Login failed.' });
    }
  },

  getMe: (req: AuthenticatedRequest, res: Response) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    const user = userService.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  }
};
