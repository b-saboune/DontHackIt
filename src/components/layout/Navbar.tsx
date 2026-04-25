"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { ShieldAlert, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-text">
            <ShieldAlert size={24} className="text-primary" />
            <span>Crush Bullying</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/report" className="text-muted hover:text-text transition-colors font-medium text-sm">
              Signaler
            </Link>
            <Link href="/#resources" className="text-muted hover:text-text transition-colors font-medium text-sm">
              Ressources
            </Link>
            {session?.user?.role === "ADMIN" && (
              <Link href="/admin" className="text-muted hover:text-text transition-colors font-medium text-sm">
                Admin
              </Link>
            )}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <>
                <Link href="/dashboard">
                  <Button variant="secondary" size="sm">
                    Mon espace
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Connexion
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm">
                    Créer un compte
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[#F2F2F7]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 flex flex-col gap-3">
          <Link href="/report" className="text-text font-medium py-2" onClick={() => setMobileOpen(false)}>
            Signaler
          </Link>
          <Link href="/#resources" className="text-text font-medium py-2" onClick={() => setMobileOpen(false)}>
            Ressources
          </Link>
          {session?.user?.role === "ADMIN" && (
            <Link href="/admin" className="text-text font-medium py-2" onClick={() => setMobileOpen(false)}>
              Admin
            </Link>
          )}
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            {session ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                  <Button variant="secondary" size="sm" className="w-full">Mon espace</Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => signOut({ callbackUrl: "/" })} className="w-full">
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full">Connexion</Button>
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Créer un compte</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
