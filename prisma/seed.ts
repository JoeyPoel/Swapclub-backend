import {ProductState, PointActivityType, Status, Condition, DefectLevel, FabricTier, BrandTier, Gender, Category, Size } from "@prisma/client";
import bcrypt from "bcryptjs";
import prisma from "../src/config/prisma";

/**
 * function used for creating initial test data
 * @author Joris Mioulet
 */
async function main() {
  console.log("Starting seed script...");
  try { await seedUser(); } catch (e) { console.error("Error seeding user:", e); }
  try { await seedWallet(); } catch (e) { console.error("Error seeding wallet:", e); }
  try { await seedCustomer(); } catch (e) { console.error("Error seeding customer:", e); }
  try { await seedProduct(); } catch (e) { console.error("Error seeding product:", e); }
  try { await seedSwap(); } catch (e) { console.error("Error seeding swap:", e); }
  try { await seedGrade(); } catch (e) { console.error("Error seeding grade:", e); }
  try { await seedPointActivities(); } catch (e) { console.error("Error seeding point activities:", e); }
  try { await seedEvents(); } catch (e) { console.error("Error seeding events:", e); }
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
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await prisma.user.create({
    data: {
      userId: "1", // als je afhankelijk bent van '1' in gradedBy/buyerId
      email,
      userName: "Swapclub Admin",
      passwordHash,
      permissionLevel: 1,
    },
  });

  console.log("Admin user created:");
  console.log({ email: admin.email });
}

async function seedWallet(): Promise<void> {
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
  const points = 58;

  const existingWallet = await prisma.wallet.findUnique({
    where: { walletNumber },
  });

  if (existingWallet) {
    console.log("Wallet already exists, skipping seed");
    return;
  }

  const wallet = await prisma.wallet.create({
    data: {
      walletNumber,
      points,
    },
  });

  console.log("Wallet created");
  console.log({ WalletNumber: wallet.walletNumber, Points: wallet.points });
}

async function seedCustomer(): Promise<void> {
  const email = "JohnDoe@email.com";
  const customerPassword = "John@Doe1";
  const customerWallet = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const existingCustomer = await prisma.customer.findUnique({
    where: { email },
  });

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
        userName: "JohnDoe",
        passwordHash: customerPasswordHash,
        walletNumber: customerWallet,

      }
    });

    console.log('Customer created');
    console.log({ email: email, password: customerPassword, wallet: customerWallet });
  }

  const customerPasswordHash = await bcrypt.hash(customerPassword, 10);


  console.log("Customer created");
  console.log({ email, password: customerPassword, wallet: customerWallet });
}

async function seedProduct(): Promise<void> {
  const productCode = "pr01";
  const productName = "Test Product";
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e"; // zelfde als in seedWallet

  const existingProduct = await prisma.product.findUnique({
    where: { licensePlate: productCode },
  });

  if (existingProduct) {
    console.log("Product already exists, skipping seed");
    return;
  }
  else {
    const product = await prisma.product.create({
      data: {
        licensePlate: productCode,
        name: productName,
        description: "This is a test product",
        gradedBy: "1",
        price: 100,
        pictures: ["https://cdn.deporvillage.com/cdn-cgi/image/h=605,w=484,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/TNF-NF0A88TX21L_001.jpg"],
        brand: "The North Face",
        gender: Gender.UNISEX,
        size: Size.M,
        category: Category.CLOTHING,
        color: "Black",
        address: "123 Swap St",
        walletNumber: walletNumber,
        status: Status.IN_STOCK,
      }
    });

    console.log("Product created");
    console.log({ licensePlate: product.licensePlate, name: product.name });
  }
}

async function seedGrade(): Promise<void> {
  const productCode = "pr01";

  const existingGrade = await prisma.grade.findFirst({
    where: { productLicensePlate: productCode },
  });

  if (existingGrade) {
    console.log("Grade already exists, skipping seed");
    return;
  }

  const grade = await prisma.grade.create({
    data: {
      productLicensePlate: productCode,
      gradedByUserId: "1",
      gradeDate: new Date(),
      condition: Condition.USED,
      defectLevel: DefectLevel.NONE,
      fabricTier: FabricTier.TIER_1,
      brandTier: BrandTier.TIER_1,
      productState: ProductState.GRADED,
      basePoints: 50,
      totalMultiplier: 1.0,
      finalScore: 50,
      formula: "basePoints(50) * totalMultiplier(1.0)",
      answers: {},
      selections: [],
    },
  });

  console.log("Grade created");
  console.log({ gradeId: grade.gradeId, productLicensePlate: grade.productLicensePlate });
}

async function seedSwap(): Promise<void> {
  const productCode = "pr01";

  const existingSwap = await prisma.swap.findFirst({
    where: { productLicensePlate: productCode },
  });

  if (existingSwap) {
    console.log("Swap already exists, skipping seed");
    return;
  }

  const swap = await prisma.swap.create({
    data: {
      productLicensePlate: productCode,
      buyerId: "1", // koppelt aan customerId "1"
      swapTime: new Date(),
    },
  });

  console.log("Swap created");
  console.log({
    swapId: swap.swapId,
    productLicensePlate: swap.productLicensePlate,
  });
}

async function seedPointActivities(): Promise<void> {
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const now = new Date();
  const monthAgo = new Date();
  monthAgo.setMonth(now.getMonth() - 1);

  const weekAgo = new Date();
  weekAgo.setDate(now.getDate() - 7);

  const dayAgo = new Date();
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
        walletNumber,
        points: activity.points,
        title: activity.title,
        type: activity.type,
        timestamp: activity.timestamp,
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
