export interface User {
  id: string;
  email: string;
  name: string;
  verified: boolean;
  role: string;
  credits: number;
  storageUsed: number;
  storageLimit: number;
  plan: "Free" | "Pro" | "Business";
  joinedAt: string;
}

export interface ToolkitFile {
  id: string;
  name: string;
  type: string;
  size: number;
  folder: string;
  ownerId: string;
  isFavorite: boolean;
  isDeleted: boolean;
  createdAt: string;
  processedUrl?: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  type: "upload" | "file_process" | "security" | "ai_generation" | "billing";
  title: string;
  description: string;
  timestamp: string;
  status: "completed" | "processing" | "failed";
}

export interface MediaTool {
  id: string;
  name: string;
  category: "video" | "audio" | "image" | "document" | "ai";
  description: string;
  interactiveOptions: {
    label: string;
    type: "select" | "text" | "number" | "boolean" | "textarea" | "range";
    key: string;
    defaultValue: any;
    options?: string[];
    min?: number;
    max?: number;
  }[];
}

export interface ToolExecutionResponse {
  success: boolean;
  jobId: string;
  logs: string[];
  outputName: string;
  outputSize: number;
  creditsLeft: number;
  activity: ActivityLog;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "error" | "info" | "warning";
}
