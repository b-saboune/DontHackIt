"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Dialog, DialogFooter } from "@/components/ui/Dialog";
import { Textarea } from "@/components/ui/Textarea";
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
  Users,
  FileText,
  Clock,
  AlertTriangle,
  CheckCircle,
  Filter,
  Eye,
  MessageSquare,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { formatDate, formatDistanceToNow } from "@/lib/dateUtils";

async function fetchAllReports(params: {
  status?: string;
  urgency?: string;
  page?: number;
}): Promise<{ reports: ReportWithRelations[]; total: number }> {
  const sp = new URLSearchParams();
  if (params.status) sp.set("status", params.status);
  if (params.urgency) sp.set("urgency", params.urgency);
  sp.set("page", String(params.page ?? 1));
  const res = await fetch(`/api/reports?${sp.toString()}`);
  if (!res.ok) throw new Error("Erreur lors du chargement");
  return res.json();
}

async function updateReport(
  id: string,
  data: { status?: string; note?: string }
) {
  const res = await fetch(`/api/reports/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erreur lors de la mise à jour");
  return res.json();
}

const STATUS_OPTIONS = [
  { value: "", label: "Tous les statuts" },
  { value: "RECEIVED", label: "Reçu" },
  { value: "ANALYZING", label: "En analyse" },
  { value: "TREATED", label: "Traité" },
  { value: "TRANSMITTED", label: "Transmis" },
  { value: "CLOSED", label: "Clôturé" },
];

const URGENCY_OPTIONS = [
  { value: "", label: "Toutes les urgences" },
  { value: "CRITICAL", label: "Critique" },
  { value: "HIGH", label: "Élevée" },
  { value: "MEDIUM", label: "Modérée" },
  { value: "LOW", label: "Faible" },
];

const STATUS_UPDATE_OPTIONS = [
  { value: "RECEIVED", label: "Reçu" },
  { value: "ANALYZING", label: "En analyse" },
  { value: "TREATED", label: "Traité" },
  { value: "TRANSMITTED", label: "Transmis" },
  { value: "CLOSED", label: "Clôturé" },
];

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState("");
  const [filterUrgency, setFilterUrgency] = useState("");
  const [page, setPage] = useState(1);
  const [selectedReport, setSelectedReport] =
    useState<ReportWithRelations | null>(null);
  const [noteText, setNoteText] = useState("");
  const [newStatus, setNewStatus] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-reports", filterStatus, filterUrgency, page],
    queryFn: () =>
      fetchAllReports({ status: filterStatus, urgency: filterUrgency, page }),
  });

  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { status?: string; note?: string };
    }) => updateReport(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-reports"] });
      setSelectedReport(null);
      setNoteText("");
      setNewStatus("");
    },
  });

  const reports = data?.reports ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / 10);

  const statusCounts = reports.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const criticalCount = reports.filter((r) => r.urgency === "CRITICAL").length;

  const handleUpdate = () => {
    if (!selectedReport) return;
    mutation.mutate({
      id: selectedReport.id,
      data: {
        status: newStatus || undefined,
        note: noteText || undefined,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Dashboard Admin</h1>
          <p className="text-muted mt-1">
            Gérez et traitez les signalements de cyberharcèlement.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => refetch()}
          className="gap-1.5"
        >
          <RefreshCw size={15} />
          Actualiser
        </Button>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {
            label: "Total",
            value: total,
            icon: <FileText size={20} className="text-primary" />,
            bg: "bg-primary/10",
          },
          {
            label: "En attente",
            value: statusCounts["RECEIVED"] ?? 0,
            icon: <Clock size={20} className="text-warning" />,
            bg: "bg-warning/10",
          },
          {
            label: "Critiques",
            value: criticalCount,
            icon: <AlertTriangle size={20} className="text-danger" />,
            bg: "bg-danger/10",
          },
          {
            label: "Traités",
            value:
              (statusCounts["TREATED"] ?? 0) +
              (statusCounts["CLOSED"] ?? 0),
            icon: <CheckCircle size={20} className="text-success" />,
            bg: "bg-success/10",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-surface rounded-xl border border-border p-5 flex items-center gap-4"
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.bg}`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-text">{stat.value}</p>
              <p className="text-xs text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-wrap items-center gap-3">
        <Filter size={16} className="text-muted flex-shrink-0" />
        <span className="text-sm font-medium text-text">Filtrer :</span>
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="w-44">
            <Select
              options={STATUS_OPTIONS}
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setPage(1);
              }}
              className="py-2 text-sm"
            />
          </div>
          <div className="w-44">
            <Select
              options={URGENCY_OPTIONS}
              value={filterUrgency}
              onChange={(e) => {
                setFilterUrgency(e.target.value);
                setPage(1);
              }}
              className="py-2 text-sm"
            />
          </div>
        </div>
        <p className="text-sm text-muted ml-auto">
          {total} résultat{total > 1 ? "s" : ""}
        </p>
      </div>

      {/* Reports table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        {isLoading && (
          <div className="space-y-0">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-16 border-b border-border bg-border/20 animate-pulse"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="p-8 text-center text-danger text-sm">
            Erreur lors du chargement des signalements.
          </div>
        )}

        {!isLoading && reports.length === 0 && (
          <div className="py-16 text-center">
            <TrendingUp size={36} className="text-border mx-auto mb-3" />
            <p className="text-muted">Aucun signalement avec ces filtres.</p>
          </div>
        )}

        {!isLoading && reports.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background border-b border-border">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Ref.
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Type
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Urgence
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Statut
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Auteur
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-muted uppercase tracking-wide">
                    Date
                  </th>
                  <th className="p-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reports.map((report) => (
                  <tr
                    key={report.id}
                    className="hover:bg-background/50 transition-colors"
                  >
                    <td className="p-4">
                      <span className="font-mono text-xs text-muted">
                        #{report.id.slice(0, 8).toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-text">
                        {HARASSMENT_TYPE_LABELS[report.type]}
                      </span>
                    </td>
                    <td className="p-4">
                      <Badge
                        className={
                          URGENCY_COLORS[report.urgency as UrgencyLevel]
                        }
                      >
                        {URGENCY_LABELS[report.urgency as UrgencyLevel]}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge
                        className={STATUS_COLORS[report.status as ReportStatus]}
                      >
                        {STATUS_LABELS[report.status as ReportStatus]}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {report.isAnonymous ? (
                        <span className="text-muted text-xs italic">
                          Anonyme
                        </span>
                      ) : (
                        <span className="text-text">
                          {report.user?.name ?? report.user?.email ?? "—"}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-muted">
                      {formatDistanceToNow(new Date(report.createdAt))}
                    </td>
                    <td className="p-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => {
                          setSelectedReport(report);
                          setNewStatus(report.status);
                        }}
                      >
                        <Eye size={15} />
                        Gérer
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-border">
            <Button
              variant="secondary"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Précédent
            </Button>
            <span className="text-sm text-muted">
              Page {page} / {totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Suivant
            </Button>
          </div>
        )}
      </div>

      {/* Report detail / edit modal */}
      <Dialog
        open={!!selectedReport}
        onClose={() => {
          setSelectedReport(null);
          setNoteText("");
          setNewStatus("");
        }}
        title={`Signalement #${selectedReport?.id.slice(0, 8).toUpperCase()}`}
        className="max-w-2xl"
      >
        {selectedReport && (
          <div className="space-y-5">
            {/* Meta info */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-background">
              <div>
                <p className="text-xs text-muted mb-0.5">Type</p>
                <p className="text-sm font-medium text-text">
                  {HARASSMENT_TYPE_LABELS[selectedReport.type]}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted mb-0.5">Urgence</p>
                <Badge
                  className={
                    URGENCY_COLORS[selectedReport.urgency as UrgencyLevel]
                  }
                >
                  {URGENCY_LABELS[selectedReport.urgency as UrgencyLevel]}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted mb-0.5">Date</p>
                <p className="text-sm text-text">
                  {formatDate(new Date(selectedReport.createdAt))}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted mb-0.5">Auteur</p>
                <p className="text-sm text-text">
                  {selectedReport.isAnonymous
                    ? "Anonyme"
                    : (selectedReport.user?.name ??
                      selectedReport.user?.email ??
                      "—")}
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-sm font-medium text-text mb-2">Description</p>
              <p className="text-sm text-muted leading-relaxed p-4 rounded-xl bg-background border border-border">
                {selectedReport.description}
              </p>
            </div>

            {/* Evidences */}
            {selectedReport.evidences.length > 0 && (
              <div>
                <p className="text-sm font-medium text-text mb-2">
                  Preuves ({selectedReport.evidences.length})
                </p>
                <div className="space-y-1.5">
                  {selectedReport.evidences.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border"
                    >
                      <FileText size={14} className="text-muted" />
                      <a
                        href={ev.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline truncate"
                      >
                        {ev.fileName}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Admin notes history */}
            {selectedReport.adminNotes.length > 0 && (
              <div>
                <p className="text-sm font-medium text-text mb-2 flex items-center gap-1.5">
                  <MessageSquare size={15} />
                  Notes internes ({selectedReport.adminNotes.length})
                </p>
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {selectedReport.adminNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-xl bg-background border border-border"
                    >
                      <p className="text-sm text-text">{note.content}</p>
                      <p className="text-xs text-muted mt-1">
                        {formatDate(new Date(note.createdAt))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Update status */}
            <Select
              label="Modifier le statut"
              options={STATUS_UPDATE_OPTIONS}
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            />

            {/* Add note */}
            <Textarea
              label="Ajouter une note interne (optionnel)"
              placeholder="Observations, actions entreprises..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={3}
            />

            <DialogFooter>
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedReport(null);
                  setNoteText("");
                  setNewStatus("");
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                loading={mutation.isPending}
                onClick={handleUpdate}
                disabled={!newStatus && !noteText}
              >
                Enregistrer
              </Button>
            </DialogFooter>
          </div>
        )}
      </Dialog>
    </div>
  );
}
