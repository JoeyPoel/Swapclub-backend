// prisma/seed.ts
import { PrismaClient, ProductState } from "@prisma/client";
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
        userId: "1",
        email: email,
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

  const existingCustomer = await prisma.customer.findUnique({where: { email: customerEmail }});
  if (existingCustomer) {
    console.log("Customer already exists, skipping seed");
  }
  else
  {
    const customerPasswordHash = await bcrypt.hash(customerPassword, 10);
    const user = await prisma.customer.create({
      data: {
        customerId: "1",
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

  const productCode = "pr01"
  const productName = "Test Product"
  const existingProduct = await prisma.product.findUnique({where: { licensePlate: productCode }});

  if(existingProduct)
  {
    console.log("Product already exists, skipping seed");
  }
  else
  {
    const product = await prisma.product.create({
      data: {
        licensePlate: productCode,
        name: productName,
        description: "This is a test product",
        gradeDate: new Date(),
        gradedBy: "1",
        price: 100,
        state: ProductState.GRADED,
        pictures: ["https://cdn.deporvillage.com/cdn-cgi/image/h=605,w=484,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/TNF-NF0A88TX21L_001.jpg"],
      }
    });

    console.log("Product created");
    console.log({licensePlate: product.licensePlate, name: product.name });
  }

  const existingSwap = await prisma.swap.findFirst({where: { productLicensePlate: productCode }});
  
  if(existingSwap)
  {
    console.log("Swap already exists, skipping seed");
  }
  else
  {
    const swap = await prisma.swap.create({
      data: {
        productLicensePlate: productCode,
        buyerId: "1",
        swapTime: new Date(),
      }
    });
    console.log("Swap created");
    console.log({swapId: swap.swapId, productLicensePlate: swap.productLicensePlate });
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

