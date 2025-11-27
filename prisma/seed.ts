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
  let emails = [
    "Alice@example.com", "Bob@example.com", "Charlie@example.com", "David@example.com", "Eve@example.com", 
    "Lars@example.com", "Juup@example.com", "Bastiaan@example.com", "Joris@example.com", "Koen@example.com", "Marko@example.com"
  ];
  let names = ["Alice", "Bob", "Charlie", "David", "Eve", "Lars", "Juup", "Bastiaan", "Joris", "Koen", "Marko"];
  let passwords = ["password1", "password2", "password3", "password4", "password5", "password6", "password7", "password8", "password9", "password10"];

  for (let i = 0; i < names.length; i++) {
    const existing = await prisma.employee.findUnique({ where: { email: emails[i] } });
    if (existing) {
      console.log("Admin already exists, skipping seed");
      continue;
    }
    let salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(passwords[i] + salt);
    const admin = await prisma.employee.create({
      data: {
        email: emails[i],
        employeeName: names[i],
        passwordHash,
        salt: salt,
        permissionLevel: 1
      },
    });
    console.log("Admin employee created:");
    console.log({ email: admin.email });
  }
  for (let i = 0; i < names.length; i++) {
    const existing = await prisma.customer.findUnique({ where: { email: emails[i] } });
    if (existing) {
      console.log("Customer already exists, skipping seed");
      continue;
    }
    let salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(passwords[i] + salt);
    const customer = await prisma.customer.create({
      data: {
        email: emails[i],
        customerName: names[i],
        passwordHash,
        salt: salt,
        profilePicture: "",
        wallet: 0
      },
    });
    console.log("Customer created:");
    console.log({ email: customer.email });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
