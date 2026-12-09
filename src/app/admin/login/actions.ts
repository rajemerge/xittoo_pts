"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";

export async function loginAction(_: { error: string }, fd: FormData) {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "इमेल र पासवर्ड लेख्नुहोस्।" };

  let admin = await prisma.admin.findUnique({ where: { email } });

  // First run: if there are no admins yet, accept the ADMIN_EMAIL / ADMIN_PASSWORD from .env and create it.
  if (!admin && (await prisma.admin.count()) === 0) {
    const envEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
    if (email === envEmail && password === process.env.ADMIN_PASSWORD) {
      admin = await prisma.admin.create({
        data: { email, name: process.env.ADMIN_NAME ?? "Admin", passwordHash: await bcrypt.hash(password, 12) },
      });
    }
  }

  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return { error: "इमेल वा पासवर्ड मिलेन।" };
  }
  await createSession(admin);
  redirect("/admin");
}
