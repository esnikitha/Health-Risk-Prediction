import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { databaseRepository } from '../repositories/databaseRepository.js';
import { User } from '../../src/types.js';

const JWT_SECRET = process.env.JWT_SECRET || 'health_risk_prediction_system_secret_key_2026';

export const userService = {
  register: async (email: string, password: string, name: string) => {
    const existing = databaseRepository.getUserByEmail(email);
    if (existing) {
      throw new Error('User already exists with this email address.');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      email,
      name,
      createdAt: new Date().toISOString()
    };

    databaseRepository.createUser(user, passwordHash);

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    return { user, token };
  },

  login: async (email: string, password: string) => {
    const userRecord = databaseRepository.getUserByEmail(email);
    if (!userRecord) {
      throw new Error('Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(password, userRecord.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    const user: User = {
      id: userRecord.id,
      email: userRecord.email,
      name: userRecord.name,
      createdAt: userRecord.createdAt
    };

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    return { user, token };
  },

  getUserById: (id: string) => {
    const record = databaseRepository.getUserById(id);
    if (!record) return null;
    return {
      id: record.id,
      email: record.email,
      name: record.name,
      createdAt: record.createdAt
    };
  }
};
