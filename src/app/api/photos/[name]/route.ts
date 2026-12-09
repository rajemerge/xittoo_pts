import { readFile } from "fs/promises";
import path from "path";
import { getSession } from "@/lib/session";
import { MIME, PHOTO_DIR, PHOTO_NAME } from "@/lib/storage";

// Photos are private: only a signed-in admin can view them.
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });
  const { name } = await params;
  if (!PHOTO_NAME.test(name)) return new Response("Not found", { status: 404 });
  try {
    const file = await readFile(path.join(PHOTO_DIR, name));
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": MIME[name.split(".").pop()!],
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
