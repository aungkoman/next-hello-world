import QRCode from "qrcode";

// Use the configured canonical origin. A forwarded Host header must never
// determine the destination printed on restaurant tables.
export function menuUrl(origin = process.env.AUTH_URL) {
  if (!origin) throw Error("Configure AUTH_URL before generating QR codes");
  const url = new URL(origin);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password)
    throw Error("AUTH_URL must be an HTTP(S) origin");
  return new URL("/menu", url).href;
}

export function menuCode(format: "png" | "svg", destination = menuUrl()) {
  const options = { errorCorrectionLevel: "Q", margin: 4, width: 1024 } as const;
  return format === "png"
    ? QRCode.toBuffer(destination, options)
    : QRCode.toString(destination, { ...options, type: "svg" });
}
