// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
/**
 * function used for creating a single admin account to test with
 * @author Joris Mioulet
 * @returns 
 */
async function main() {
  const email = "admin@swapclub.local";
  const password = "theSwapClub!@#";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Admin already exists, skipping seed");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      email,
      userName: "Swapclub Admin",
      passwordHash,
      permissionLevel: 1
    },
  });

  console.log("Admin user created:");
  console.log({ email: admin.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
