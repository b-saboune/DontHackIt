"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  URGENCY_LABELS,
  URGENCY_COLORS,
  HARASSMENT_TYPE_LABELS,
  type ReportWithRelations,
  type ReportStatus,
  type UrgencyLevel,
} from "@/types";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "@/lib/dateUtils";

async function fetchReports(): Promise<{
  reports: ReportWithRelations[];
  total: number;
}> {
  const res = await fetch("/api/reports");
  if (!res.ok) throw new Error("Erreur lors du chargement");
  return res.json();
}

const STATUS_ICONS = {
  RECEIVED: <Clock size={16} />,
  ANALYZING: <AlertTriangle size={16} />,
  TREATED: <CheckCircle size={16} />,
  TRANSMITTED: <ChevronRight size={16} />,
  CLOSED: <CheckCircle size={16} />,
};

export default function UserDashboard() {
  const { data: session } = useSession();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["reports", "user"],
    queryFn: fetchReports,
    enabled: !!session,
  });

  const reports = data?.reports ?? [];
  const total = data?.total ?? 0;

  const statusCounts = reports.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">
            Bonjour, {session?.user?.name ?? "utilisateur"} 👋
          </h1>
          <p className="text-muted mt-1">
            {total > 0
              ? `Vous avez ${total} signalement${total > 1 ? "s" : ""} en cours.`
              : "Aucun signalement pour le moment."}
          </p>
        </div>
        <Link href="/report">
          <Button variant="primary" size="sm" className="gap-1.5">
            <Plus size={16} />
            Nouveau signalement
          </Button>
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(
          [
            ["RECEIVED", "Reçus"],
            ["ANALYZING", "En analyse"],
            ["TREATED", "Traités"],
            ["CLOSED", "Clôturés"],
          ] as [string, string][]
        ).map(([status, label]) => (
          <div
            key={status}
            className="bg-surface rounded-xl border border-border p-4"
          >
            <p className="text-xs text-muted mb-1">{label}</p>
            <p className="text-2xl font-bold text-text">
              {statusCounts[status] ?? 0}
            </p>
          </div>
        ))}
      </div>

      {/* Reports list */}
      <div>
        <h2 className="text-lg font-semibold text-text mb-4">
          Mes signalements
        </h2>

        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-border/40 animate-pulse"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="p-6 rounded-xl bg-danger/10 text-danger text-center text-sm">
            Erreur lors du chargement de vos signalements.
          </div>
        )}

        {!isLoading && reports.length === 0 && (
          <div className="py-16 text-center">
            <FileText size={40} className="text-border mx-auto mb-4" />
            <p className="text-muted font-medium">
              Aucun signalement pour le moment.
            </p>
            <p className="text-muted text-sm mt-1 mb-6">
              Vous pouvez faire votre premier signalement dès maintenant.
            </p>
            <Link href="/report">
              <Button variant="primary" size="md">
                Faire un signalement
              </Button>
            </Link>
          </div>
        )}

        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-surface rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge
                      className={STATUS_COLORS[report.status as ReportStatus]}
                    >
                      <span className="flex items-center gap-1">
                        {STATUS_ICONS[report.status as ReportStatus]}
                        {STATUS_LABELS[report.status as ReportStatus]}
                      </span>
                    </Badge>
                    <Badge
                      className={URGENCY_COLORS[report.urgency as UrgencyLevel]}
                    >
                      {URGENCY_LABELS[report.urgency as UrgencyLevel]}
                    </Badge>
                    <span className="text-xs text-muted">
                      {HARASSMENT_TYPE_LABELS[report.type]}
                    </span>
                  </div>

                  <p className="text-sm text-text line-clamp-2 mb-2">
                    {report.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span>
                      Créé {formatDistanceToNow(new Date(report.createdAt))}
                    </span>
                    {report.evidences.length > 0 && (
                      <span>{report.evidences.length} preuve(s)</span>
                    )}
                    <span className="font-mono">
                      #{report.id.slice(0, 8).toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <ChevronRight size={18} className="text-muted" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
