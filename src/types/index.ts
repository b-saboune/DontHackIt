import { HarassmentType, ReportStatus, UrgencyLevel } from "@prisma/client";

export type { HarassmentType, ReportStatus, UrgencyLevel };

export interface ReportWithRelations {
  id: string;
  description: string;
  type: HarassmentType;
  urgency: UrgencyLevel;
  status: ReportStatus;
  isAnonymous: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string | null;
  evidences: Evidence[];
  adminNotes: AdminNote[];
  user?: {
    id: string;
    name: string | null;
    email: string;
  } | null;
}

export interface Evidence {
  id: string;
  reportId: string;
  fileUrl: string;
  fileType: string;
  fileName: string;
  fileSize: number | null;
  createdAt: Date;
}

export interface AdminNote {
  id: string;
  reportId: string;
  content: string;
  createdAt: Date;
}

export const HARASSMENT_TYPE_LABELS: Record<HarassmentType, string> = {
  CYBERSTALKING: "Cyberharcèlement / Traque",
  THREATS: "Menaces",
  HATE_SPEECH: "Discours haineux",
  DOXXING: "Doxxing",
  IMPERSONATION: "Usurpation d'identité",
  SEXUAL_HARASSMENT: "Harcèlement sexuel",
  BULLYING: "Intimidation",
  OTHER: "Autre",
};

export const URGENCY_LABELS: Record<UrgencyLevel, string> = {
  LOW: "Faible",
  MEDIUM: "Modérée",
  HIGH: "Élevée",
  CRITICAL: "Critique",
};

export const STATUS_LABELS: Record<ReportStatus, string> = {
  RECEIVED: "Reçu",
  ANALYZING: "En analyse",
  TREATED: "Traité",
  TRANSMITTED: "Transmis",
  CLOSED: "Clôturé",
};

export const URGENCY_COLORS: Record<UrgencyLevel, string> = {
  LOW: "bg-success/10 text-success",
  MEDIUM: "bg-warning/10 text-warning",
  HIGH: "bg-danger/10 text-danger",
  CRITICAL: "bg-danger text-white",
};

export const STATUS_COLORS: Record<ReportStatus, string> = {
  RECEIVED: "bg-primary/10 text-primary",
  ANALYZING: "bg-warning/10 text-warning",
  TREATED: "bg-success/10 text-success",
  TRANSMITTED: "bg-secondary/10 text-secondary",
  CLOSED: "bg-muted/10 text-muted",
};
