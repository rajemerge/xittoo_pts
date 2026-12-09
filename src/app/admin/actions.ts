"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { COOKIE, requireAdmin } from "@/lib/session";

export async function logoutAction() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login");
}

export async function setStatusAction(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status"));
  if (!["PENDING", "APPROVED", "REJECTED"].includes(status)) return;
  await prisma.application.update({ where: { id }, data: { status: status as "PENDING" } });
  revalidatePath(`/admin/${id}`);
  revalidatePath("/admin");
}
