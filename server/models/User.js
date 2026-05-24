import mongoose from 'mongoose';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const JSON_DB_PATH = path.join(__dirname, '..', 'data', 'users.json');

// Define standard Mongoose Schema
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Avoid OverwriteModelError in case of hot-reloads
let MongooseUserModel;
try {
  MongooseUserModel = mongoose.model('User');
} catch (e) {
  MongooseUserModel = mongoose.model('User', UserSchema);
}

// -------------------------------------------------------------
// LOCAL JSON DATABASE FALLBACK ENGINE
// -------------------------------------------------------------
class JSONDatabase {
  static async init() {
    try {
      const dir = path.dirname(JSON_DB_PATH);
      await fs.mkdir(dir, { recursive: true });
      try {
        await fs.access(JSON_DB_PATH);
      } catch {
        // File doesn't exist, create it with an empty array
        await fs.writeFile(JSON_DB_PATH, JSON.stringify([], null, 2));
      }
    } catch (error) {
      console.error('Error initializing JSON database directory:', error);
    }
  }

  static async readAll() {
    await this.init();
    try {
      const data = await fs.readFile(JSON_DB_PATH, 'utf-8');
      return JSON.parse(data || '[]');
    } catch (error) {
      console.error('Error reading JSON database:', error);
      return [];
    }
  }

  static async writeAll(users) {
    await this.init();
    try {
      await fs.writeFile(JSON_DB_PATH, JSON.stringify(users, null, 2));
    } catch (error) {
      console.error('Error writing to JSON database:', error);
    }
  }

  static async findOne(query) {
    const users = await this.readAll();
    const key = Object.keys(query)[0];
    const value = query[key];

    if (!key) return null;

    // Direct match check (with lowercase support for email)
    return users.find(user => {
      if (key === 'email') {
        return user.email.toLowerCase() === value.toLowerCase();
      }
      return user[key] === value;
    }) || null;
  }

  static async findById(id) {
    const users = await this.readAll();
    return users.find(user => user._id === id || user.id === id) || null;
  }

  static async create(userData) {
    const users = await this.readAll();
    
    // Construct database document mimicking MongoDB structure
    const newUser = {
      _id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      name: userData.name,
      email: userData.email.toLowerCase().trim(),
      password: userData.password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await this.writeAll(users);
    return newUser;
  }
}

// Ensure the local folder/file is ready on server launch
JSONDatabase.init();

// -------------------------------------------------------------
// UNIFIED DATABASE HANDLER SELECTOR
// -------------------------------------------------------------
const useMongoDB = () => {
  return mongoose.connection.readyState === 1; // 1 = connected
};

export const User = {
  // Find a user by single criteria (e.g. email)
  findOne: async (query) => {
    if (useMongoDB()) {
      return await MongooseUserModel.findOne(query);
    } else {
      return await JSONDatabase.findOne(query);
    }
  },

  // Find a user by ID
  findById: async (id) => {
    if (useMongoDB()) {
      return await MongooseUserModel.findById(id).select('-password');
    } else {
      const user = await JSONDatabase.findById(id);
      if (user) {
        // Exclude password in return format
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      }
      return null;
    }
  },

  // Create a new user
  create: async (userData) => {
    if (useMongoDB()) {
      return await MongooseUserModel.create(userData);
    } else {
      return await JSONDatabase.create(userData);
    }
  },

  // Helper check for active engine
  getDatabaseType: () => {
    return useMongoDB() ? 'MongoDB (Atlas/Local)' : 'Local JSON File Database';
  }
};
