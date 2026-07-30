import fs from 'fs';
import path from 'path';
import { User, PredictionResult, HealthProfileInput } from '../src/types.js';

interface DatabaseSchema {
  users: Array<User & { passwordHash: string }>;
  predictions: PredictionResult[];
  profiles: Array<{ id: string; userId: string; timestamp: string; data: HealthProfileInput }>;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'health_db.json');

class LocalDB {
  private data: DatabaseSchema = {
    users: [],
    predictions: [],
    profiles: []
  };

  constructor() {
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(fileContent);
      } else {
        this.save();
      }
    } catch (err) {
      console.error('Failed to initialize database file:', err);
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database file:', err);
    }
  }

  // User Operations
  public createUser(user: User, passwordHash: string): User {
    const existing = this.data.users.find(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (existing) {
      throw new Error('User already exists with this email.');
    }
    const record = { ...user, passwordHash };
    this.data.users.push(record);
    this.save();
    return user;
  }

  public getUserByEmail(email: string) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public getUserById(id: string) {
    return this.data.users.find(u => u.id === id);
  }

  // Prediction Operations
  public savePrediction(prediction: PredictionResult): PredictionResult {
    this.data.predictions.unshift(prediction);
    this.save();
    return prediction;
  }

  public getPredictionsByUser(userId: string): PredictionResult[] {
    return this.data.predictions.filter(p => p.userId === userId);
  }

  public getAllPredictions(): PredictionResult[] {
    return this.data.predictions;
  }

  public getPredictionById(id: string): PredictionResult | undefined {
    return this.data.predictions.find(p => p.id === id);
  }

  // Profile Operations
  public saveProfile(userId: string, data: HealthProfileInput) {
    const record = {
      id: `prof_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      userId,
      timestamp: new Date().toISOString(),
      data
    };
    this.data.profiles.push(record);
    this.save();
    return record;
  }
}

export const db = new LocalDB();
