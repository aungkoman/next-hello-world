import { prisma } from "../lib/db";
import { seedPrintedMenu } from "./printed-menu";

async function main() {
  await prisma.$transaction(seedPrintedMenu);
  console.log("Imported menu pages 1–10. Existing products and variants were preserved.");
}
main().catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
