import { prisma } from "../lib/db";
import { seedMenuImages } from "./printed-menu";

async function main() {
  await prisma.$transaction(seedMenuImages);
  console.log("Updated missing printed-menu photos and the old Hawaiian stock photo.");
}
main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
