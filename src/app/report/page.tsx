import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import ReportForm from "@/components/report/ReportForm";
import { ShieldAlert } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faire un signalement",
  description: "Signalez un cas de cyberharcèlement de façon sécurisée et confidentielle.",
};

export default function ReportPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-4">
              <ShieldAlert size={28} className="text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-text mb-2">
              Faire un signalement
            </h1>
            <p className="text-muted leading-relaxed">
              Décrivez les faits en toute confidentialité. Notre équipe traitera
              votre dossier dans les plus brefs délais.
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            <ReportForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
