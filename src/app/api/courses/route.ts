import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

// GET /api/courses?category=&level=&q=  — public catalog
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const category = searchParams.get("category") || undefined;
  const level = searchParams.get("level") || undefined;
  const q = searchParams.get("q") || undefined;

  const courses = await db.course.findMany({
    where: {
      published: true,
      ...(category && { category: category as never }),
      ...(level && { level: level as never }),
      ...(q && {
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
        ],
      }),
    },
    include: {
      instructor: { select: { name: true, avatarUrl: true } },
      _count: { select: { enrollments: true, modules: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ courses });
}

// POST /api/courses — teachers/admins create a course
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !["TEACHER", "ADMIN"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => ({}));
  const { title, description, category, level, priceCents, durationText } = body;
  if (!title || !description || !category) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const slug =
    String(title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Math.random().toString(36).slice(2, 6);

  const course = await db.course.create({
    data: {
      title,
      slug,
      description,
      category,
      level: level ?? "BASIC",
      priceCents: priceCents ?? 0,
      durationText,
      instructorId: session.sub,
    },
  });

  return NextResponse.json({ course });
}
