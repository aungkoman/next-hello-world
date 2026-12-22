import { Download, ExternalLink } from "lucide-react";
import Image from "next/image";
import { requireUser } from "@/lib/auth";
import { menuCode, menuUrl } from "@/lib/qr";

export default async function QRPage() {
  await requireUser();
  const url = menuUrl();
  const preview = Buffer.from(await menuCode("svg", url)).toString("base64");
  return (
    <>
      <header className="adm-heading">
        <div>
          <h1>QR codes</h1>
          <p>One code for every table.</p>
        </div>
        <a className="adm-btn secondary" href="/menu" target="_blank" rel="noopener">
          View menu <ExternalLink size={16} />
        </a>
      </header>
      <section className="adm-card flex flex-wrap items-center gap-6">
        <Image
          alt="QR code for the public menu"
          width={280}
          height={280}
          className="max-w-full h-auto border border-gray-200 rounded-2xl"
          unoptimized
          src={"data:image/svg+xml;base64," + preview}
        />
        <div className="flex-1 min-w-[min(100%,240px)] max-w-lg space-y-4">
          <div>
            <h2>Public menu</h2>
            <p className="wrap-anywhere">{url}</p>
          </div>
          <p className="text-[#67736c]">
            Menu changes appear on the next visit. Keep this address the same so printed codes keep working.
          </p>
          {url.startsWith("http:") && (
            <p role="alert" className="bg-amber-50 p-3 text-amber-900 text-sm rounded-xl">
              For testing only. Set AUTH_URL to your public HTTPS address before printing.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <a className="adm-btn" download href="/admin/qr-codes/download?format=png">
              <Download size={16} /> Download PNG
            </a>
            <a className="adm-btn secondary" download href="/admin/qr-codes/download?format=svg">
              <Download size={16} /> Download SVG
            </a>
          </div>
          <p className="text-sm text-[#67736c]">
            Use SVG for print. Keep the white border and test a scan on a phone before printing in bulk.
          </p>
        </div>
      </section>
    </>
  );
}
