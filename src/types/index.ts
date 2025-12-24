export type Category = 'health' | 'education' | 'finance' | 'business' | 'entertainment' | 'environment' | 'social' | 'productivity' | 'transportation' | 'other';

export type Status = 'discovered' | 'analyzing' | 'prototype_ready' | 'production_ready' | 'archived';

export type Priority = 'high' | 'medium' | 'low';

export type Effort = 'low' | 'medium' | 'high';

export type ScrapingStatus = 'running' | 'completed' | 'failed';

export type CommentTarget = 'idea' | 'prototype';

export interface SimilarSolution {
  name: string;
  url: string;
  description: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: Category;
  source_url?: string;
  source_platform?: string;
  upvotes: number;
  downvotes: number;
  status: Status;
  priority_level: Priority;
  feasibility_score: number;
  confidence_score: number;
  next_steps?: string;
  project_outline?: string;
  tags: string[];
  similar_solutions: SimilarSolution[];
  created_at: string;
  author?: string;
}

export interface Prototype {
  id: string;
  idea_id: string;
  title: string;
  description: string;
  features: string[];
  tech_stack: string[];
  wireframe_description: string;
  feasibility_analysis: string;
  estimated_effort: Effort;
  rating: number;
  rating_count: number;
  created_at: string;
}

export interface Comment {
  id: string;
  target_type: CommentTarget;
  target_id: string;
  content: string;
  author_name: string;
  upvotes: number;
  created_at: string;
}

export interface ScrapingSession {
  id: string;
  status: ScrapingStatus;
  sources: string[];
  ideas_found: number;
  category_filter?: Category;
  error_message?: string;
  created_at: string;
}

export interface DashboardStats {
  total_ideas: number;
  total_prototypes: number;
  production_ready: number;
  recent_ideas: Idea[];
  category_breakdown: Record<Category, number>;
}