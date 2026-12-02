import { serveUpload } from "@/lib/serve-upload";

export const dynamic = "force-dynamic";

// Serves gallery photos uploaded from /admin after the server started.
export async function GET(request: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  return serveUpload(request, "gallery", path);
}
