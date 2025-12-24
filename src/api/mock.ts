import { Idea, Prototype, Comment, DashboardStats, Category, ScrapingSession } from '@/types';

// Mock data for development
const mockIdeas: Idea[] = [
  {
    id: '1',
    title: 'AI-Powered Mental Health Chatbot',
    description: 'A conversational AI that provides 24/7 mental health support and crisis intervention.',
    category: 'health',
    source_url: 'https://reddit.com/r/mentalhealth/post1',
    source_platform: 'Reddit',
    upvotes: 45,
    downvotes: 3,
    status: 'discovered',
    priority_level: 'high',
    feasibility_score: 8.5,
    confidence_score: 85,
    next_steps: 'Research existing solutions, define MVP features, create technical architecture',
    tags: ['mental-health', 'chatbot', 'crisis-intervention'],
    similar_solutions: [
      { name: 'Woebot', url: 'https://woebot.io', description: 'AI chatbot for mental health' },
      { name: 'Wysa', url: 'https://wysa.io', description: 'AI companion for mental wellness' }
    ],
    created_at: '2024-01-15T10:30:00Z',
    author: 'healthtech_enthusiast'
  },
  {
    id: '2',
    title: 'Smart Waste Management System',
    description: 'IoT sensors and AI to optimize waste collection routes and reduce environmental impact.',
    category: 'environment',
    source_url: 'https://hackernews.com/item?id=123456',
    source_platform: 'Hacker News',
    upvotes: 32,
    downvotes: 1,
    status: 'prototype_ready',
    priority_level: 'medium',
    feasibility_score: 7.2,
    confidence_score: 72,
    tags: ['iot', 'waste-management', 'sustainability'],
    similar_solutions: [
      { name: 'Bigbelly', url: 'https://bigbelly.com', description: 'Smart waste & recycling solutions' }
    ],
    created_at: '2024-01-14T15:45:00Z'
  }
];

const mockPrototypes: Prototype[] = [
  {
    id: '1',
    idea_id: '2',
    title: 'EcoWaste AI Platform',
    description: 'Smart waste management platform with predictive analytics',
    features: ['Route optimization', 'Fill-level monitoring', 'Predictive maintenance', 'Analytics dashboard'],
    tech_stack: ['React', 'Node.js', 'MongoDB', 'IoT sensors', 'Machine Learning'],
    wireframe_description: 'Dashboard with map view, sensor data visualization, and route planning interface',
    feasibility_analysis: 'High feasibility with existing IoT technology and proven ML algorithms',
    estimated_effort: 'medium',
    rating: 4.2,
    rating_count: 15,
    created_at: '2024-01-16T09:00:00Z'
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async getDashboardStats(): Promise<DashboardStats> {
    await delay(500);
    return {
      total_ideas: mockIdeas.length,
      total_prototypes: mockPrototypes.length,
      production_ready: mockIdeas.filter(i => i.status === 'production_ready').length,
      recent_ideas: mockIdeas.slice(0, 5),
      category_breakdown: mockIdeas.reduce((acc, idea) => {
        acc[idea.category] = (acc[idea.category] || 0) + 1;
        return acc;
      }, {} as Record<Category, number>)
    };
  },

  async getIdeas(filters?: { category?: Category; search?: string; sort?: string }): Promise<Idea[]> {
    await delay(300);
    let filtered = [...mockIdeas];
    
    if (filters?.category) {
      filtered = filtered.filter(idea => idea.category === filters.category);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(idea => 
        idea.title.toLowerCase().includes(search) || 
        idea.description.toLowerCase().includes(search)
      );
    }
    
    if (filters?.sort === 'popular') {
      filtered.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    } else if (filters?.sort === 'feasibility') {
      filtered.sort((a, b) => b.feasibility_score - a.feasibility_score);
    }
    
    return filtered;
  },

  async getIdea(id: string): Promise<Idea | null> {
    await delay(200);
    return mockIdeas.find(idea => idea.id === id) || null;
  },

  async voteIdea(id: string, type: 'up' | 'down'): Promise<void> {
    await delay(100);
    const idea = mockIdeas.find(i => i.id === id);
    if (idea) {
      if (type === 'up') idea.upvotes++;
      else idea.downvotes++;
    }
  },

  async startDiscovery(country: string, category?: Category): Promise<ScrapingSession> {
    await delay(1000);
    const session: ScrapingSession = {
      id: Date.now().toString(),
      status: 'running',
      sources: ['Reddit', 'Hacker News', 'Product Hunt'],
      ideas_found: 0,
      category_filter: category,
      created_at: new Date().toISOString()
    };
    
    setTimeout(() => {
      session.status = 'completed';
      session.ideas_found = Math.floor(Math.random() * 10) + 3;
    }, 3000);
    
    return session;
  },

  async generateProjectOutline(ideaId: string): Promise<string> {
    await delay(2000);
    return `# Project Outline\n\n## Overview\nComprehensive development plan for implementing this AI solution.\n\n## MVP Features\n- Core functionality implementation\n- User authentication system\n- Basic dashboard interface\n- Data collection and processing\n\n## Technical Architecture\n- Frontend: React with TypeScript\n- Backend: Node.js/Express API\n- Database: PostgreSQL\n- AI/ML: Python with TensorFlow/PyTorch\n- Deployment: Docker containers on AWS\n\n## Development Phases\n\n### Phase 1: Foundation (4 weeks)\n- Set up development environment\n- Implement core backend APIs\n- Create basic frontend structure\n- Set up CI/CD pipeline\n\n### Phase 2: Core Features (6 weeks)\n- Implement main functionality\n- Add user management\n- Create dashboard interface\n- Integrate AI/ML components\n\n### Phase 3: Enhancement (4 weeks)\n- Add advanced features\n- Implement analytics\n- Performance optimization\n- Security hardening\n\n## Team Requirements\n- 1 Full-stack Developer\n- 1 AI/ML Engineer\n- 1 UI/UX Designer\n- 1 DevOps Engineer\n\n## Timeline\nTotal estimated duration: 14 weeks\n\n## Success Metrics\n- User adoption rate > 70%\n- System uptime > 99.5%\n- Response time < 2 seconds\n- User satisfaction score > 4.0/5.0`;
  },

  async generatePrototype(ideaId: string): Promise<Prototype> {
    await delay(2500);
    const idea = mockIdeas.find(i => i.id === ideaId);
    if (!idea) throw new Error('Idea not found');
    
    return {
      id: Date.now().toString(),
      idea_id: ideaId,
      title: `${idea.title} - Prototype`,
      description: `Rapid prototype implementation of ${idea.title}`,
      features: [
        'User authentication',
        'Core functionality',
        'Basic dashboard',
        'Data visualization',
        'Mobile responsive design'
      ],
      tech_stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
      wireframe_description: 'Clean, modern interface with intuitive navigation and responsive design',
      feasibility_analysis: 'High feasibility using proven technologies and established patterns',
      estimated_effort: 'medium',
      rating: 0,
      rating_count: 0,
      created_at: new Date().toISOString()
    };
  },

  async getPrototypes(): Promise<Prototype[]> {
    await delay(300);
    return mockPrototypes;
  },

  async getComments(targetType: 'idea' | 'prototype', targetId: string): Promise<Comment[]> {
    await delay(200);
    return [];
  }
};