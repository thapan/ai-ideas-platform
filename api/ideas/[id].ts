import { PrismaClient } from '@prisma/client';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const prisma = new PrismaClient();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const idea = await prisma.idea.findUnique({
        where: { id: id as string }
      });

      if (!idea) {
        return res.status(404).json({ error: 'Idea not found' });
      }

      const formattedIdea = {
        ...idea,
        tags: idea.tags ? JSON.parse(idea.tags) : [],
        similar_solutions: idea.similar_solutions ? JSON.parse(idea.similar_solutions) : []
      };

      res.json(formattedIdea);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch idea' });
    }
  }

  if (req.method === 'PATCH') {
    try {
      const { type } = req.body;
      
      const updateData = type === 'up' 
        ? { upvotes: { increment: 1 } }
        : { downvotes: { increment: 1 } };

      await prisma.idea.update({
        where: { id: id as string },
        data: updateData
      });

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update vote' });
    }
  }
}