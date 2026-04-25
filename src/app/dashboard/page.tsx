import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import UserDashboard from "@/components/dashboard/UserDashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mon espace",
  description: "Suivez vos signalements et gérez votre compte.",
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <UserDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
