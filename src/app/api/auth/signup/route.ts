import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, createSessionCookie } from "@/lib/auth";
import { signupSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  const json = await req.json().catch(() => null);
  const parsed = signupSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  const { name, email, password, role } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);

  const user = await db.user.create({
    data: {
      name,
      email,
      passwordHash,
      role,
      ...(role === "STUDENT" && { studentProfile: { create: {} } }),
      ...(role === "TEACHER" && { teacherProfile: { create: {} } }),
      ...(role === "PARENT" && { parentProfile: { create: {} } }),
    },
  });

  await createSessionCookie({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  return NextResponse.json({
    user: { id: user.id, name: user.name, role: user.role },
    redirect: `/dashboard/${user.role.toLowerCase()}`,
  });
}
