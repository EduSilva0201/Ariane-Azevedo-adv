
import { readFile } from "node:fs/promises";
import path from "node:path";
import { mediaDir } from "../../../lib/site-content.mjs";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { name } = await params;
  if (!/^[a-f0-9]{64}\.webp$/.test(name)) return new Response(null, { status: 404 });
  try {
    const data = await readFile(path.join(mediaDir, name));
    return new Response(data, {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return new Response(null, { status: 404 });
  }
}
