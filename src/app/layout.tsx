import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Crush Bullying — Contre le cyberharcèlement",
    template: "%s | Crush Bullying",
  },
  description:
    "Plateforme sécurisée pour signaler et combattre le cyberharcèlement au Togo. Signalez anonymement, suivez votre dossier, accédez à des ressources.",
  keywords: ["cyberharcèlement", "signalement", "Togo", "sécurité", "harcèlement"],
  authors: [{ name: "Crush Bullying" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-background text-text antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
