import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { reportSchema } from "@/lib/validations";

export async function GET(request: Request) {
  const session = await auth();
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const urgency = searchParams.get("urgency");
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = parseInt(searchParams.get("limit") ?? "10");

  try {
    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (urgency) where.urgency = urgency;

    // Regular users only see their own reports
    if (session?.user?.role !== "ADMIN") {
      if (session?.user?.id) {
        where.userId = session.user.id;
      } else {
        return NextResponse.json({ reports: [], total: 0 });
      }
    }

    const [reports, total] = await Promise.all([
      prisma.report.findMany({
        where,
        include: {
          evidences: true,
          adminNotes: true,
          user: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.report.count({ where }),
    ]);

    return NextResponse.json({ reports, total });
  } catch (error) {
    console.error("[GET /api/reports]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    const body = await request.json();
    const parsed = reportSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const report = await prisma.report.create({
      data: {
        description: parsed.data.description,
        type: parsed.data.type,
        urgency: parsed.data.urgency,
        isAnonymous: parsed.data.isAnonymous,
        userId: parsed.data.isAnonymous ? null : session?.user?.id ?? null,
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch (error) {
    console.error("[POST /api/reports]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
