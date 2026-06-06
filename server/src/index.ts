import express from 'express';
import cors from 'cors';
import { PrismaClient } from './generated/prisma';
import dotenv from 'dotenv';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Setup Prisma with the MariaDB adapter
const connectionString = process.env.DATABASE_URL || "mysql://johndoe:randompassword@db:3306/mydb";
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

app.use(cors());
app.use(express.json());

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, city, message } = req.body;
    
    if (!name || !email || !phone || !city) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const submission = await prisma.contactSubmission.create({
      data: { name, email, phone, city, message }
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error('Error saving contact submission:', error);
    res.status(500).json({ error: 'Failed to save submission' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
