import { NextResponse } from "next/server";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { applicationSchema } from "@/lib/schema";
import { PHOTO_DIR, sniff } from "@/lib/storage";

const MAX = 2 * 1024 * 1024;
const np = (n: number) =>
  String(n)
    .padStart(4, "0")
    .replace(/\d/g, (d) => "०१२३४५६७८९"[+d]);
const fail = (errors: Record<string, string[]>) =>
  NextResponse.json({ errors }, { status: 422 });

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (!form) return fail({ course: ["अमान्य अनुरोध"] });

  let json: unknown = null;
  try {
    json = JSON.parse(String(form.get("data") ?? ""));
  } catch {}
  const parsed = applicationSchema.safeParse(json);
  const errors: Record<string, string[]> = parsed.success
    ? {}
    : { ...parsed.error.flatten().fieldErrors };

  const file = form.get("photo");
  let buf: Buffer | null = null,
    ext: ReturnType<typeof sniff> = null;
  if (!(file instanceof File) || file.size === 0)
    errors.photo = ["फोटो अपलोड गर्नुहोस्"];
  else if (file.size > MAX) errors.photo = ["फोटो २ MB भन्दा सानो हुनुपर्छ"];
  else {
    buf = Buffer.from(await file.arrayBuffer());
    ext = sniff(buf);
    if (!ext) errors.photo = ["JPG, PNG वा WebP फोटो मात्र मान्य छ"];
  }
  if (!parsed.success || Object.keys(errors).length) return fail(errors);

  const { declaration, ...data } = parsed.data;
  const current = data.sameAddress
    ? {
        curProvince: data.province,
        curDistrict: data.district,
        curMunicipality: data.municipality,
        curWard: data.ward,
        curTole: data.tole,
      }
    : {};
  const name = `${randomUUID()}.${ext}`;
  await mkdir(PHOTO_DIR, { recursive: true });
  await writeFile(path.join(PHOTO_DIR, name), buf!);

  try {
    const row = await prisma.$transaction(async (tx) => {
      const created = await tx.application.create({
        data: {
          ...data,
          ...current,
          declaration: Boolean(declaration),
          photo: name,
        },
      });
      return tx.application.update({
        where: { id: created.id },
        data: { regNo: `XITTOO-८३-${np(created.id)}` },
      });
    });
    return NextResponse.json({ regNo: row.regNo }, { status: 201 });
  } catch (e) {
    console.error(e);
    await unlink(path.join(PHOTO_DIR, name)).catch(() => {});
    return NextResponse.json(
      { message: "सर्भरमा समस्या आयो, पुनः प्रयास गर्नुहोस्" },
      { status: 500 },
    );
  }
}
