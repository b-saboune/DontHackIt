import Link from "next/link";
import { ShieldAlert, Phone, Mail, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl text-text mb-3">
              <ShieldAlert size={22} className="text-primary" />
              <span>Crush Bullying</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Une plateforme sécurisée pour signaler et combattre le cyberharcèlement au Togo.
              Ensemble, nous pouvons faire la différence.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-text mb-3 text-sm">Plateforme</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/report" className="hover:text-primary transition-colors">Faire un signalement</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition-colors">Mon espace</Link></li>
              <li><Link href="/#resources" className="hover:text-primary transition-colors">Ressources</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text mb-3 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Phone size={14} />
                <span>+228 XX XX XX XX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} />
                <a href="mailto:contact@crushbullying.tg" className="hover:text-primary transition-colors">
                  contact@crushbullying.tg
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={14} />
                <span>Lomé, Togo</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} Crush Bullying. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
