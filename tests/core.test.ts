import test from "node:test";
import assert from "node:assert/strict";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { menuUrl, menuCode } from "../lib/qr";
import { discounted } from "../lib/prices";
import { upload, getImage } from "../lib/upload";

test("rounds a discount to whole kyat once", () => {
  assert.equal(discounted(12900, 15), 10965);
  assert.equal(discounted(101, 50), 51);
});

test("only HTTP(S) menu destinations without credentials are accepted", () => {
  assert.equal(menuUrl("https://example.org/other"), "https://example.org/menu");
  assert.throws(() => menuUrl("file:///etc/hosts"));
  assert.throws(() => menuUrl("https://user:pw@example.org"));
});

test("the actual PNG QR decodes to the public menu and the SVG is scalable", async () => {
  const url = menuUrl("https://menu.example.org");
  const image = await menuCode("png", url);
  assert.ok(Buffer.isBuffer(image));
  const { data, width, height } = PNG.sync.read(image);
  assert.equal(jsQR(new Uint8ClampedArray(data), width, height)?.data, url);
  assert.match(String(await menuCode("svg", url)), /^<svg .*viewBox=/);
});

test("rejects paths, disguised text and oversized uploads", async () => {
  assert.equal(await getImage("../.env"), null);
  await assert.rejects(upload(new File(["oops"], "foo.png", { type: "image/png" })));
  await assert.rejects(upload(new File([new ArrayBuffer(5 * 1024 ** 2 + 1)], "foo.jpg")));
});
