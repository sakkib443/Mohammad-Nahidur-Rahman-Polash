import { serveUpload } from "@/lib/serve-upload";

export const dynamic = "force-dynamic";

/**
 * Serves the APK files in `public/apps`.
 *
 * Going through a route rather than linking straight at /apps/<file>.apk gives
 * every download the right content type and a sane filename, and keeps working
 * for files added after the server booted.
 */
export async function GET(
  request: Request,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path } = await ctx.params;
  return serveUpload(request, "apps", path);
}
