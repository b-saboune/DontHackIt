"use client";

import { useState, useRef } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { reportSchema, type ReportInput } from "@/lib/validations";
import {
  HARASSMENT_TYPE_LABELS,
  URGENCY_LABELS,
} from "@/types";
import {
  AlertTriangle,
  Upload,
  X,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  FileImage,
  Film,
  Link as LinkIcon,
  EyeOff,
  Eye,
} from "lucide-react";
import { useRouter } from "next/navigation";

type Step = 1 | 2 | 3 | 4;

interface UploadedFile {
  file: File;
  preview?: string;
}

const STEPS = [
  { id: 1, title: "Type & Urgence" },
  { id: 2, title: "Description" },
  { id: 3, title: "Preuves" },
  { id: 4, title: "Anonymat" },
];

export default function ReportForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [evidenceLinks, setEvidenceLinks] = useState<string[]>([""]);
  const [submitted, setSubmitted] = useState(false);
  const [reportId, setReportId] = useState("");
  const [serverError, setServerError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ReportInput>({
    resolver: zodResolver(reportSchema),
    /** Garde type / urgence / description quand les étapes précédentes sont démontées. */
    shouldUnregister: false,
    defaultValues: {
      isAnonymous: false,
    },
  });

  const isAnonymous = watch("isAnonymous");

  const radioBooleanOpts = {
    setValueAs: (v: unknown) => v === true || v === "true",
  };

  const harassmentOptions = Object.entries(HARASSMENT_TYPE_LABELS).map(
    ([value, label]) => ({ value, label })
  );
  const urgencyOptions = Object.entries(URGENCY_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const newFiles = files
      .filter((f) => f.size <= 20 * 1024 * 1024)
      .map((file) => ({
        file,
        preview: file.type.startsWith("image/")
          ? URL.createObjectURL(file)
          : undefined,
      }));
    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => {
      const updated = [...prev];
      if (updated[index].preview) URL.revokeObjectURL(updated[index].preview!);
      updated.splice(index, 1);
      return updated;
    });
  };

  const addLink = () => setEvidenceLinks((prev) => [...prev, ""]);
  const removeLink = (i: number) =>
    setEvidenceLinks((prev) => prev.filter((_, idx) => idx !== i));
  const updateLink = (i: number, val: string) =>
    setEvidenceLinks((prev) => {
      const copy = [...prev];
      copy[i] = val;
      return copy;
    });

  const nextStep = async () => {
    let fieldsToValidate: (keyof ReportInput)[] = [];
    if (step === 1) fieldsToValidate = ["type", "urgency"];
    if (step === 2) fieldsToValidate = ["description"];

    const valid = await trigger(fieldsToValidate);
    if (valid) setStep((s) => (s + 1) as Step);
  };

  const onSubmit = async (data: ReportInput) => {
    setServerError("");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json();
        setServerError(json.error ?? "Une erreur est survenue.");
        return;
      }

      const report = await res.json();
      setReportId(report.id);
      setSubmitted(true);
    } catch {
      setServerError("Une erreur réseau est survenue.");
    }
  };

  const onInvalid = (e: FieldErrors<ReportInput>) => {
    const messages = [
      e.type?.message,
      e.urgency?.message,
      e.description?.message,
      e.isAnonymous?.message,
    ].filter(Boolean) as string[];
    if (messages.length) {
      setServerError(
        `Vérifiez le formulaire : ${messages[0]}` +
          (messages.length > 1 ? ` (et ${messages.length - 1} autre(s))` : "")
      );
    } else {
      setServerError("Certains champs ne sont pas valides. Vérifiez chaque étape du formulaire.");
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-success" />
        </div>
        <h2 className="text-3xl font-bold text-text mb-3">
          Signalement envoyé !
        </h2>
        <p className="text-muted max-w-md mb-2">
          Votre dossier a bien été reçu. Notre équipe va l&apos;analyser dans les plus
          brefs délais.
        </p>
        <p className="text-sm text-muted mb-8">
          Référence :{" "}
          <span className="font-mono font-semibold text-text">
            {reportId.slice(0, 8).toUpperCase()}
          </span>
        </p>
        <div className="flex gap-3">
          <Button variant="primary" onClick={() => router.push("/dashboard")}>
            Suivre mon dossier
          </Button>
          <Button variant="secondary" onClick={() => router.push("/")}>
            Retour à l&apos;accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="space-y-6"
    >
      {/* Steps indicator */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((s, idx) => (
          <div key={s.id} className="flex items-center gap-2 flex-1">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                step > s.id
                  ? "bg-success text-white"
                  : step === s.id
                  ? "bg-primary text-white"
                  : "bg-border text-muted"
              }`}
            >
              {step > s.id ? <CheckCircle size={16} /> : s.id}
            </div>
            <span
              className={`text-xs font-medium hidden sm:block ${
                step === s.id ? "text-text" : "text-muted"
              }`}
            >
              {s.title}
            </span>
            {idx < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 ${
                  step > s.id ? "bg-success" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {serverError && (
        <div className="p-4 rounded-xl bg-danger/10 text-danger text-sm">
          {serverError}
        </div>
      )}

      {/* Step 1: Type & Urgency */}
      {step === 1 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h3 className="text-xl font-semibold text-text mb-1">
              Type de harcèlement
            </h3>
            <p className="text-muted text-sm mb-4">
              Identifiez le type de cyberharcèlement que vous subissez.
            </p>
          </div>

          <Select
            id="type"
            label="Type de harcèlement *"
            placeholder="Sélectionner un type"
            options={harassmentOptions}
            error={errors.type?.message}
            {...register("type")}
          />

          <Select
            id="urgency"
            label="Niveau d'urgence *"
            placeholder="Sélectionner le niveau"
            options={urgencyOptions}
            error={errors.urgency?.message}
            {...register("urgency")}
          />

          <div className="p-4 rounded-xl bg-warning/10 border border-warning/20 flex gap-3">
            <AlertTriangle size={18} className="text-warning flex-shrink-0 mt-0.5" />
            <p className="text-sm text-text">
              Si vous êtes en danger immédiat, contactez la police au{" "}
              <strong>117</strong> avant de remplir ce formulaire.
            </p>
          </div>
        </div>
      )}

      {/* Step 2: Description */}
      {step === 2 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h3 className="text-xl font-semibold text-text mb-1">
              Décrivez les faits
            </h3>
            <p className="text-muted text-sm mb-4">
              Décrivez ce qui s&apos;est passé avec le plus de détails possible.
              Restez factuel(le).
            </p>
          </div>

          <Textarea
            id="description"
            label="Description des faits *"
            placeholder="Décrivez les faits : quand, où, comment, qui..."
            rows={6}
            error={errors.description?.message}
            hint="Minimum 20 caractères. Ne partagez pas d'informations personnelles sensibles."
            {...register("description")}
          />
        </div>
      )}

      {/* Step 3: Evidence */}
      {step === 3 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h3 className="text-xl font-semibold text-text mb-1">
              Ajouter des preuves
            </h3>
            <p className="text-muted text-sm mb-4">
              Optionnel mais recommandé. Captures d&apos;écran, vidéos ou liens.
              Max 20 Mo par fichier.
            </p>
          </div>

          {/* File upload */}
          <div>
            <p className="text-sm font-medium text-text mb-2">
              Fichiers (images / vidéos)
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-3 hover:border-primary hover:bg-primary/5 transition-colors text-muted"
            >
              <Upload size={28} />
              <span className="text-sm font-medium">
                Cliquez ou glissez vos fichiers ici
              </span>
              <span className="text-xs">PNG, JPG, MP4 — max 20 Mo</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/mp4"
              multiple
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>

          {uploadedFiles.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {uploadedFiles.map((uf, idx) => (
                <div
                  key={idx}
                  className="relative rounded-xl overflow-hidden border border-border bg-surface"
                >
                  {uf.preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={uf.preview}
                      alt={uf.file.name}
                      className="w-full h-24 object-cover"
                    />
                  ) : (
                    <div className="w-full h-24 flex items-center justify-center bg-background">
                      <Film size={28} className="text-muted" />
                    </div>
                  )}
                  <div className="p-2">
                    <p className="text-xs text-muted truncate">{uf.file.name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-danger text-white flex items-center justify-center hover:bg-danger/90"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Links */}
          <div>
            <p className="text-sm font-medium text-text mb-2">Liens (URLs)</p>
            <div className="space-y-2">
              {evidenceLinks.map((link, idx) => (
                <div key={idx} className="flex gap-2">
                  <div className="relative flex-1">
                    <LinkIcon
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="url"
                      value={link}
                      onChange={(e) => updateLink(idx, e.target.value)}
                      placeholder="https://..."
                      className="w-full pl-9 pr-4 py-3 rounded-[10px] border border-border bg-surface text-text text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  {evidenceLinks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLink(idx)}
                      className="p-3 rounded-xl border border-border hover:bg-danger/10 text-muted hover:text-danger transition-colors"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addLink}
              className="mt-2 text-sm text-primary hover:underline flex items-center gap-1"
            >
              + Ajouter un lien
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Anonymity */}
      {step === 4 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h3 className="text-xl font-semibold text-text mb-1">
              Anonymat & Confirmation
            </h3>
            <p className="text-muted text-sm mb-4">
              Choisissez si vous souhaitez soumettre ce signalement de façon anonyme.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Non-anonymous */}
            <label
              className={`cursor-pointer rounded-xl border-2 p-5 transition-colors ${
                !isAnonymous ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                {...register("isAnonymous", radioBooleanOpts)}
                value="false"
              />
              <Eye size={28} className="text-primary mb-3" />
              <p className="font-semibold text-text">Avec mon compte</p>
              <p className="text-sm text-muted mt-1">
                Votre identité est liée au signalement. Vous pourrez le suivre
                dans votre espace personnel.
              </p>
            </label>

            {/* Anonymous */}
            <label
              className={`cursor-pointer rounded-xl border-2 p-5 transition-colors ${
                isAnonymous ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                {...register("isAnonymous", radioBooleanOpts)}
                value="true"
              />
              <EyeOff size={28} className="text-muted mb-3" />
              <p className="font-semibold text-text">Anonymement</p>
              <p className="text-sm text-muted mt-1">
                Aucune information personnelle n&apos;est associée. Le suivi par email
                ne sera pas disponible.
              </p>
            </label>
          </div>

          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-sm text-text">
              <strong>Récapitulatif :</strong> Vos données sont chiffrées et
              stockées en sécurité. En soumettant, vous acceptez que notre équipe
              traite ce signalement.
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={() => step > 1 && setStep((s) => (s - 1) as Step)}
          disabled={step === 1}
        >
          <ChevronLeft size={18} />
          Précédent
        </Button>

        {step < 4 ? (
          <Button type="button" variant="primary" size="md" onClick={nextStep}>
            Suivant
            <ChevronRight size={18} />
          </Button>
        ) : (
          <Button type="submit" variant="primary" size="md" loading={isSubmitting}>
            Envoyer le signalement
            <CheckCircle size={18} />
          </Button>
        )}
      </div>
    </form>
  );
}
