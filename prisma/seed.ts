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
    
  }
  else
  {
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


  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
  const points = 10;
  let existingWallet = await prisma.customer.findUnique({ where: {walletNumber}});
  if(existingWallet)
  {
    console.log("Wallet already exists, skipping seed");
  }
  else
  {
     const wallet = await prisma.wallet.create(
      {
        data: {
          walletNumber: walletNumber,
          points: points,
        }
      }
     );
     
     console.log("Wallet created");
     console.log({WalletNumber: walletNumber, Points: points});
  }

  const customerEmail = "JohnDoe@email.com"
  const customerPassword = "John@Doe1"
  const customerWallet = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const existingCustomer = await prisma.customer.findUnique({where: { email }});
  if (existingCustomer) {
    console.log("Customer already exists, skipping seed");
  }
  else
  {
    const customerPasswordHash = await bcrypt.hash(customerPassword, 10);
    const user = await prisma.customer.create({
      data: {
        email: customerEmail,
        userName: "JohnDoe",
        passwordHash: customerPasswordHash,
        walletNumber: customerWallet,
        tokens: 100
      }
    });

    console.log('Customer created');
    console.log({email: customerEmail, password: customerPassword, wallet: customerWallet });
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

