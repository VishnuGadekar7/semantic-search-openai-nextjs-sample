export type UserRole = 'admin' | 'team';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  adminId: string;
  members: string[]; // user IDs
  createdAt: Date;
}

export interface DocumentMetadata {
  id: string;
  title: string;
  category: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'active' | 'resolved' | 'pending';
  tags: string[];
  resolutionTime?: number;
  teamId: string;
  uploadedBy: string;
  uploadedAt: Date;
}

// Analytics types
export interface AnalyticsData {
  searchesByCategory: Record<string, number>;
  resolutionTimes: Array<{ date: string, avgTime: number }>;
  topSearchedTerms: Array<{ term: string, count: number }>;
  issueDistribution: Record<string, number>;
}