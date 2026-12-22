import { getImage } from "@/lib/upload";

export async function GET(_: Request, { params }: { params: Promise<{key: string}> }) {
  const bytes = await getImage((await params).key);
  if (!bytes) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/webp", "Cache-Control":"public, max-age=31536000, immutable" },
  });
}
