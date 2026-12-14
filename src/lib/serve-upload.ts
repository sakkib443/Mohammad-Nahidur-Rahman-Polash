import "server-only";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";

/**
 * Serves files uploaded from /admin after the server started.
 *
 * `next start` only serves public/ files that existed when it booted, so a
 * photo or video uploaded later would 404 until a restart. Files that existed
 * at boot are still served by Next itself; only newer ones reach this handler.
 */

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".apk": "application/vnd.android.package-archive",
};

const SAFE_SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export async function serveUpload(
  request: Request,
  folder: "gallery" | "media" | "apps",
  segments: string[],
): Promise<Response> {
  const notFound = () => new Response("Not found", { status: 404 });

  if (!segments.length || !segments.every((s) => SAFE_SEGMENT.test(s))) return notFound();
  const type = TYPES[path.extname(segments[segments.length - 1]).toLowerCase()];
  if (!type) return notFound();

  const root = path.join(process.cwd(), "public", folder);
  const filePath = path.resolve(root, ...segments);
  if (!filePath.startsWith(root + path.sep)) return notFound();

  let size: number;
  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) return notFound();
    size = stat.size;
  } catch {
    return notFound();
  }

  const name = segments[segments.length - 1];
  const headers: Record<string, string> = {
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    "X-Content-Type-Options": "nosniff",
  };

  // An APK is only ever a download; naming it stops Chrome inventing one.
  if (type === "application/vnd.android.package-archive") {
    headers["Content-Disposition"] = `attachment; filename="${name}"`;
  }

  // Videos need byte ranges for seeking (and Safari will not play without them).
  const range = request.headers.get("range");
  const match = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (match && (match[1] || match[2])) {
    let start = match[1] ? Number(match[1]) : size - Number(match[2]);
    let end = match[1] && match[2] ? Number(match[2]) : size - 1;
    start = Math.max(0, start);
    end = Math.min(end, size - 1);
    if (start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    const stream = fs.createReadStream(filePath, { start, end });
    return new Response(Readable.toWeb(stream) as ReadableStream, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }

  const stream = fs.createReadStream(filePath);
  return new Response(Readable.toWeb(stream) as ReadableStream, {
    status: 200,
    headers: { ...headers, "Content-Length": String(size) },
  });
}
