import { PrismaClient } from '@prisma/client';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const prisma = new PrismaClient();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      const { category, search, sort } = req.query;
      
      let where: any = {};
      if (category) where.category = category;
      if (search) {
        where.OR = [
          { title: { contains: search as string } },
          { description: { contains: search as string } }
        ];
      }

      let orderBy: any = { created_at: 'desc' };
      if (sort === 'popular') orderBy = { upvotes: 'desc' };
      if (sort === 'feasibility') orderBy = { feasibility_score: 'desc' };

      const ideas = await prisma.idea.findMany({
        where,
        orderBy,
        take: 50
      });

      const formattedIdeas = ideas.map(idea => ({
        ...idea,
        tags: idea.tags ? JSON.parse(idea.tags) : [],
        similar_solutions: idea.similar_solutions ? JSON.parse(idea.similar_solutions) : []
      }));

      res.json(formattedIdeas);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch ideas' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { title, description, category, tags, similar_solutions } = req.body;
      
      const idea = await prisma.idea.create({
        data: {
          title,
          description,
          category,
          tags: JSON.stringify(tags || []),
          similar_solutions: JSON.stringify(similar_solutions || [])
        }
      });

      res.json(idea);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create idea' });
    }
  }
}