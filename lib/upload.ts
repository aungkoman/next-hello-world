import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import sharp from "sharp";

const folder = join(process.cwd(), "uploads");
function storage() {
  const {
    R2_ENDPOINT: endpoint,
    R2_ACCESS_KEY_ID: accessKeyId,
    R2_SECRET_ACCESS_KEY: secretAccessKey,
    R2_BUCKET: Bucket,
  } = process.env;
  if (!(endpoint || accessKeyId || secretAccessKey || Bucket)) return null;
  if (!endpoint || !accessKeyId || !secretAccessKey || !Bucket) throw Error("Incomplete R2 configuration");
  return {
    Bucket,
    client: new S3Client({
      region: "auto",
      endpoint,
      credentials: { accessKeyId, secretAccessKey },
    }),
  };
}

export async function upload(file: File) {
  if (file.size > 5 * 1024 ** 2 || file.size === 0) throw Error("Invalid file size");
  const input = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25_000_000 });
  const { format } = await input.metadata();
  if (!["jpeg", "webp", "png"].includes(format)) throw Error("Use JPEG, PNG or WebP");
  // Re-encode the decoded pixels and discard all metadata before serving an upload.
  const image = await input
    .rotate()
    .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer();
  const key = randomUUID() + ".webp";
  const r2 = storage();
  if (r2) {
    await r2.client.send(
      new PutObjectCommand({
        Bucket: r2.Bucket,
        Key: key,
        Body: image,
        ContentType: "image/webp",
      }),
    );
  } else {
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, key), image, { flag: "wx" });
  }
  return "/uploads/" + key;
}

export async function getImage(key: string) {
  if (!/^[a-f0-9-]{36}\.webp$/.test(key)) return null;
  const r2 = storage();
  try {
    if (!r2) return new Uint8Array(await readFile(join(folder, key)));
    const data = await r2.client.send(new GetObjectCommand({ Bucket: r2.Bucket, Key: key }));
    return data.Body?.transformToByteArray();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT" || (error as Error).name === "NoSuchKey")
      return null;
    throw error;
  }
}
