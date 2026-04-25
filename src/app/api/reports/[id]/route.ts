import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const { status, note } = body;

    const updateData: Record<string, unknown> = {};
    if (status) updateData.status = status;

    const report = await prisma.report.update({
      where: { id },
      data: updateData,
    });

    if (note) {
      await prisma.adminNote.create({
        data: { reportId: id, content: note },
      });
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error("[PATCH /api/reports/:id]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  try {
    const { id } = await params;
    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        evidences: true,
        adminNotes: { orderBy: { createdAt: "desc" } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    if (!report) {
      return NextResponse.json({ error: "Signalement introuvable" }, { status: 404 });
    }

    // Check access: admin can see all, user only their own
    if (
      session?.user?.role !== "ADMIN" &&
      report.userId !== session?.user?.id
    ) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error("[GET /api/reports/:id]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
