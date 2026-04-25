"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { ShieldAlert, Eye, EyeOff, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setServerError("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const json = await res.json();
      setServerError(json.error ?? "Une erreur est survenue.");
      return;
    }

    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-text">
            <ShieldAlert size={28} className="text-primary" />
            Crush Bullying
          </Link>
          <h1 className="text-2xl font-semibold text-text mt-6 mb-1">
            Créer votre compte
          </h1>
          <p className="text-muted text-sm">
            Déjà inscrit(e) ?{" "}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Se connecter
            </Link>
          </p>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm">
          {serverError && (
            <div className="mb-5 p-4 rounded-xl bg-danger/10 text-danger text-sm">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              id="name"
              label="Nom complet"
              type="text"
              placeholder="Votre nom"
              error={errors.name?.message}
              {...register("name")}
            />

            <Input
              id="email"
              label="Adresse email"
              type="email"
              placeholder="exemple@email.com"
              error={errors.email?.message}
              {...register("email")}
            />

            <div className="relative">
              <Input
                id="password"
                label="Mot de passe"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 caractères"
                error={errors.password?.message}
                className="pr-12"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-muted hover:text-text transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Input
              id="confirmPassword"
              label="Confirmer le mot de passe"
              type="password"
              placeholder="Répétez votre mot de passe"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              className="w-full mt-2"
            >
              Créer mon compte
            </Button>
          </form>
        </div>

        {/* Benefits */}
        <div className="mt-6 space-y-2">
          {[
            "Suivi de vos signalements en temps réel",
            "Notifications par email à chaque mise à jour",
            "Accès à votre historique complet",
          ].map((benefit) => (
            <div key={benefit} className="flex items-center gap-2 text-sm text-muted">
              <CheckCircle size={16} className="text-success flex-shrink-0" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
