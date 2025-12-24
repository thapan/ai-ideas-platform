import { Idea, Prototype, Comment, DashboardStats, Category, ScrapingSession } from '@/types';

const API_BASE = process.env.NODE_ENV === 'production' 
  ? 'https://your-app.vercel.app/api' 
  : '/api';

export const api = {
  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await fetch(`${API_BASE}/dashboard`);
    return response.json();
  },

  // Ideas
  async getIdeas(filters?: { category?: Category; search?: string; sort?: string }): Promise<Idea[]> {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.sort) params.append('sort', filters.sort);
    
    const response = await fetch(`${API_BASE}/ideas?${params}`);
    return response.json();
  },

  async getIdea(id: string): Promise<Idea | null> {
    const response = await fetch(`${API_BASE}/ideas/${id}`);
    if (!response.ok) return null;
    return response.json();
  },

  async voteIdea(id: string, type: 'up' | 'down'): Promise<void> {
    await fetch(`${API_BASE}/ideas/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type })
    });
  },

  // AI-powered idea discovery (mock for now)
  async startDiscovery(country: string, category?: Category): Promise<ScrapingSession> {
    const response = await fetch(`${API_BASE}/discover`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ country, category })
    });
    return response.json();
  },

  // AI-powered project outline generation (mock for now)
  async generateProjectOutline(ideaId: string): Promise<string> {
    const response = await fetch(`${API_BASE}/generate/outline`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ideaId })
    });
    const data = await response.json();
    return data.outline;
  },

  // AI-powered prototype generation (mock for now)
  async generatePrototype(ideaId: string): Promise<Prototype> {
    const response = await fetch(`${API_BASE}/generate/prototype`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ideaId })
    });
    return response.json();
  },

  // Prototypes
  async getPrototypes(): Promise<Prototype[]> {
    const response = await fetch(`${API_BASE}/prototypes`);
    return response.json();
  },

  // Comments
  async getComments(targetType: 'idea' | 'prototype', targetId: string): Promise<Comment[]> {
    const response = await fetch(`${API_BASE}/comments?targetType=${targetType}&targetId=${targetId}`);
    return response.json();
  }
};