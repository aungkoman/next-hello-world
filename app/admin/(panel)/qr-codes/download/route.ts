import { requireUser } from "@/lib/auth";
import { menuCode } from "@/lib/qr";

export async function GET(request: Request) {
  await requireUser();
  const format = new URL(request.url).searchParams.get("format");
  if (format !== "png" && format !== "svg") return new Response(null, { status: 400 });
  const image = await menuCode(format);
  return new Response(typeof image === "string" ? image : new Uint8Array(image), {
    headers: {
      "Content-Type": format === "png" ? "image/png" : "image/svg+xml",
      "Content-Disposition": `attachment; filename="menu.${format}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
