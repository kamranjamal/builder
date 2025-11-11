import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.post('/api/pages', async (req: Request, res: Response) => {
  const { slug_en, slug_ar, title_en, title_ar, blocks_json, status, createdById, updatedById } = req.body;
  try {
    const data: any = {
      slug_en,
      slug_ar,
      title_en,
      title_ar,
      blocks_json,
      status,
    };
    if (createdById) {
      data.createdBy = { connect: { id: createdById } };
    }
    if (updatedById) {
      data.updatedBy = { connect: { id: updatedById } };
    }
    const newPage = await prisma.page.create({ data });
    res.json(newPage);
  } catch (error) {
    res.status(500).json({ error: 'Error creating page' });
  }
});

import bcrypt from 'bcrypt';

app.post('/api/users', async (req: Request, res: Response) => {
  const { email, name, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });
    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Error creating user' });
  }
});

app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error getting users' });
  }
});

app.get('/api/hello', (req: Request, res: Response) => {
  res.json({ message: 'Hello, world!' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
