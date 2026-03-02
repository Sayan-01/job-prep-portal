export interface IUser {
  id: string;
  name: string;
  email: string;
  tier: "free" | "pro";
  createdAt: string;
  updatedAt: string;
}

export interface IResumeMatch {
  id: string;
  userId: string;
  fileName: string;
  score: number;
  summary: string;
  strengths: string[];
  missingSkills: string[];
  improvementTips: string[];
  createdAt: string;
}

export interface IAIJob {
  id: string;
  userId: string;
  feature: "resume-match" | "interview-gen" | "ats-enhance";
  status: "pending" | "completed" | "failed";
  error?: string;
  createdAt: string;
}
