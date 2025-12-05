import { PrismaClient, ProductState, PointActivityType, Status, Condition, DefectLevel, BuildQuality, FabricTier, BrandTier } from "@prisma/client";
import bcrypt from "bcryptjs";
import prisma from "../src/config/prisma";

/**
 * function used for creating a single admin account to test with
 * @author Joris Mioulet
 * @returns 
 */
async function main() {
  await seedUser();
  await seedWallet();
  await seedCustomer();
  await seedPointActivities();
  await seedEvents();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

async function seedUser(): Promise<void> {
  const email = "admin@swapclub.local";
  const password = "theSwapClub!@#";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Admin already exists, skipping seed");

  }
  else {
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
}

async function seedWallet(): Promise<void> {
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
  const points = 10;
  let existingWallet = await prisma.customer.findUnique({ where: { walletNumber } });
  if (existingWallet) {
    console.log("Wallet already exists, skipping seed");
  }
  else {
    const wallet = await prisma.wallet.create(
      {
        data: {
          walletNumber: walletNumber,
          points: points,
        }
      }
    );

    console.log("Wallet created");
    console.log({ WalletNumber: walletNumber, Points: points });
  }
}
/**
 * Creates 3 item and customer data.
 * @author Batuhan Arslan & Joey van der Poel
 */
async function seedCustomer(): Promise<void> {
  const email = "JohnDoe@email.com"
  const customerPassword = "John@Doe1"
  const customerWallet = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const existingCustomer = await prisma.customer.findUnique({ where: { email: email } });
  if (existingCustomer) {
    console.log("Customer already exists, skipping seed");
  }
  else {
    const customerPasswordHash = await bcrypt.hash(customerPassword, 10);
    const user = await prisma.customer.create({
      data: {
        customerId: "1",
        email: email,
        customerName: "John Doe",

        passwordHash: customerPasswordHash,
        walletNumber: customerWallet,

      }
    });

    console.log('Customer created');
    console.log({ email: email, password: customerPassword, wallet: customerWallet });
  }

  const productCode = "pr01"
  const productName = "Test Product"
  const existingProduct = await prisma.product.findUnique({ where: { licensePlate: productCode } });

  if (existingProduct) {
    console.log("Product already exists, skipping seed");
  }
  else {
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
        brand: "The North Face",
        gender: "Unisex",
        size: "M",
        category: "Jackets",
        color: "Black",
        points: 50,
        grade: "A",
        address: "123 Swap St",
        broughtBy: "JohnDoe",
        gradedOn: new Date().toISOString(),
        status: Status.IN_STOCK,
        condition: Condition.USED,
        defectLevel: DefectLevel.NONE,
        buildQuality: BuildQuality.EXCELLENT,
        fabricTier: FabricTier.TIER_1,
        brandTier: BrandTier.A,
        productState: ProductState.GRADED,
      }
    });

    console.log("Product created");
    console.log({ licensePlate: product.licensePlate, name: product.name });
  }

  const existingSwap = await prisma.swap.findFirst({ where: { productLicensePlate: productCode } });

  if (existingSwap) {
    console.log("Swap already exists, skipping seed");
  }
  else {
    const swap = await prisma.swap.create({
      data: {
        productLicensePlate: productCode,
        buyerId: "1",
        swapTime: new Date(),
      }
    });
    console.log("Swap created");
    console.log({ swapId: swap.swapId, productLicensePlate: swap.productLicensePlate });
  }

}

/**
 * Creates 3 point activities related to a walletNumber.
 * @author Rowen Zaal.
 */
async function seedPointActivities(): Promise<void> {
  const walletNumber: string = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const now: Date = new Date();
  const monthAgo: Date = new Date();
  monthAgo.setMonth(now.getMonth() - 1);

  const weekAgo: Date = new Date();
  weekAgo.setDate(now.getDate() - 7);

  const dayAgo: Date = new Date();
  dayAgo.setDate(now.getDate() - 1);

  const activities = [
    {
      points: 120,
      title: "Items contributed at Downtown Swap",
      type: PointActivityType.CONTRIBUTION,
      timestamp: monthAgo,
    },
    {
      points: -80,
      title: "Claimed Floral Summer Dress",
      type: PointActivityType.CLAIM,
      timestamp: weekAgo,
    },
    {
      points: 50,
      title: "Attendance bonus - Sustainable Fashion Meetup",
      type: PointActivityType.BONUS,
      timestamp: dayAgo,
    },
  ];

  for (const activity of activities) {
    await prisma.pointActivity.create({
      data: {
        walletNumber: walletNumber,
        points: activity.points,
        title: activity.title,
        type: activity.type,
        timestamp: activity.timestamp
      },
    });
  }

  console.log("PointActivities created.");
}

async function seedEvents(): Promise<void> {
    const existingEvents = await prisma.event.findMany();

    if (existingEvents.length > 0) {
        console.log("Events already exist, skipping seed");
        return;
    }

    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(now.getDate() + 7);

    const twoWeeks = new Date();
    twoWeeks.setDate(now.getDate() + 14);

    await prisma.event.createMany({
        data: [
            {
                title: "First Saturdays - Gallery Tour",
                description: "Guided tour through the gallery district with focus on sustainable fashion.",
                startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 16, 0),
                endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 30),
                location: "Gallery District",
                imageUrl: "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg",
            },
            {
                title: "Downtown Clothing Swap",
                description: "Bring your clothes and swap them with others in the community.",
                startTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 14, 0),
                endTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 18, 0),
                location: "Community Center, Downtown",
                imageUrl: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg",
            },
            {
                title: "Sustainable Fashion Meetup",
                description: "Meet like-minded people and discuss sustainable fashion trends.",
                startTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 19, 0),
                endTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 21, 0),
                location: "Swap Club HQ",
                imageUrl: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
            },
        ],
    });

    console.log("Events created.");
}