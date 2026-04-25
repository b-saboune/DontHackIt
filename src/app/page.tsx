import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import {
  ShieldAlert,
  AlertTriangle,
  FileText,
  Clock,
  ArrowRight,
  Phone,
  BookOpen,
  Scale,
  Users,
  CheckCircle,
  Eye,
  Lock,
} from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <ShieldAlert size={16} />
              Plateforme sécurisée contre le cyberharcèlement
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-text leading-tight mb-6">
              Vous n&apos;êtes pas{" "}
              <span className="text-primary">seul(e)</span>.<br />
              Signalez. Agissez.
            </h1>

            <p className="text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Crush Bullying est une plateforme confidentielle pour signaler le
              cyberharcèlement au Togo. Rapidement, simplement, en toute
              sécurité — anonymement si vous le souhaitez.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/report">
                <Button size="lg" variant="primary" className="gap-2">
                  Faire un signalement
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/#how-it-works">
                <Button size="lg" variant="secondary">
                  Comment ça fonctionne
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-14 text-sm text-muted">
              <div className="flex items-center gap-2">
                <Lock size={16} className="text-success" />
                <span>Données sécurisées</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-success" />
                <span>Anonymat possible</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-success" />
                <span>Suivi en temps réel</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-surface border-y border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              {[
                { value: "100%", label: "Confidentiel" },
                { value: "24h", label: "Délai de traitement moyen" },
                { value: "0€", label: "Gratuit pour toutes les victimes" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-text mb-4">
                Comment ça fonctionne ?
              </h2>
              <p className="text-muted text-lg max-w-xl mx-auto">
                Un processus simple en 3 étapes pour obtenir de l&apos;aide rapidement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <FileText size={28} className="text-primary" />,
                  step: "01",
                  title: "Décrivez les faits",
                  description:
                    "Remplissez le formulaire de signalement en décrivant la situation, le type de harcèlement et l'urgence. Joignez vos preuves (captures, liens).",
                },
                {
                  icon: <Clock size={28} className="text-warning" />,
                  step: "02",
                  title: "Suivi en temps réel",
                  description:
                    "Notre équipe analyse votre dossier. Vous recevez des notifications à chaque mise à jour du statut de votre signalement.",
                },
                {
                  icon: <CheckCircle size={28} className="text-success" />,
                  step: "03",
                  title: "Prise en charge",
                  description:
                    "Nous intervenons, accompagnons et si nécessaire transmettons votre dossier aux autorités compétentes.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative bg-surface rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="absolute top-6 right-6 text-5xl font-bold text-border">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center mb-5">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-3">{item.title}</h3>
                  <p className="text-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Types of harassment */}
        <section className="py-20 bg-surface border-y border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text mb-4">
                Nous traitons tous les types
              </h2>
              <p className="text-muted text-lg">
                Quelle que soit la forme de harcèlement que vous subissez, nous sommes là.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                "Cyberharcèlement",
                "Menaces en ligne",
                "Discours haineux",
                "Doxxing",
                "Usurpation d'identité",
                "Harcèlement sexuel",
                "Intimidation",
                "Autres cas",
              ].map((type) => (
                <div
                  key={type}
                  className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border"
                >
                  <AlertTriangle size={16} className="text-warning flex-shrink-0" />
                  <span className="text-sm font-medium text-text">{type}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-text mb-4">Ressources utiles</h2>
              <p className="text-muted text-lg max-w-xl mx-auto">
                Informations, conseils et contacts pour vous aider face au cyberharcèlement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen size={22} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">Conseils pratiques</h3>
                <p className="text-muted text-sm leading-relaxed">
                  Que faire en cas de cyberharcèlement ? Comment conserver les preuves ?
                  Nos guides pratiques vous accompagnent pas à pas.
                </p>
                <button className="mt-4 text-primary text-sm font-medium hover:underline inline-flex items-center gap-1">
                  Lire les conseils <ArrowRight size={14} />
                </button>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mb-4">
                  <Phone size={22} className="text-success" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">Numéros d&apos;urgence</h3>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex justify-between">
                    <span>Police nationale</span>
                    <span className="font-semibold text-text">117</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Aide aux victimes</span>
                    <span className="font-semibold text-text">+228 22 20 00 00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Ligne d&apos;écoute</span>
                    <span className="font-semibold text-text">+228 90 00 00 00</span>
                  </li>
                </ul>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center mb-4">
                  <Scale size={22} className="text-warning" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">Démarches légales</h3>
                <p className="text-muted text-sm leading-relaxed">
                  Comprendre vos droits, comment porter plainte et les recours juridiques
                  disponibles au Togo contre le cyberharcèlement.
                </p>
                <button className="mt-4 text-primary text-sm font-medium hover:underline inline-flex items-center gap-1">
                  En savoir plus <ArrowRight size={14} />
                </button>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Users size={48} className="text-white/30 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">
              Prêt(e) à agir ?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Chaque signalement compte. Rejoignez la communauté Crush Bullying
              et aidons ensemble à mettre fin au cyberharcèlement au Togo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/report">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Faire un signalement maintenant
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Créer un compte
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
