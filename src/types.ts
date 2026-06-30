export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Pending' | 'Under Review' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved' | 'Closed';
  latitude: number;
  longitude: number;
  address: string;
  imageUrl?: string;
  videoUrl?: string;
  reporterName: string;
  reporterReputation: number;
  createdAt: string;
  upvotes: number;
  downvotes: number;
  verifications: Verification[];
  timeline: TimelineEvent[];
  assignedDepartment?: string;
  estimatedRepairTime?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Urgent';
  temporarySafetyMeasures?: string[];
  aiSummary?: string;
  isFake?: boolean;
  escalationRisk?: string;
  comments: Comment[];
}

export interface Verification {
  userId: string;
  userName: string;
  type: 'confirm' | 'reject';
  comment: string;
  evidenceUrl?: string;
  timestamp: string;
}

export interface TimelineEvent {
  status: string;
  note: string;
  timestamp: string;
}

export interface Comment {
  id: string;
  userName: string;
  comment: string;
  timestamp: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  level: number;
  rankName: string;
  reportsCount: number;
  verificationsCount: number;
  badges: Badge[];
}

export interface Badge {
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface AIInsights {
  highRiskLocations: string[];
  predictedFutureIssues: string[];
  seasonalTrends: string[];
  budgetEstimation: string;
  departmentWorkloads: Record<string, number>;
  communityScore: number;
  suggestedMaintenanceSchedule: string[];
}
