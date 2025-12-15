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
const walletNumber = [
    "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e", 
    "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6", 
    "z9y8x7w6-v5u4-t3s2-r1q0-p9o8n7m6l5k4", 
    "q1w2e3r4-t5y6-u7i8-o9p0-a1s2d3f4g5h6", 
    "j1k2l3m4-n5b6-v7c8-x9z0-a1q2w3e4r5t6"
];
async function seedWallet(): Promise<void> {
    const points = [100, 200, 300, 400, 500];

    for (let i = 0; i < walletNumber.length; i++) {
        const walletNum = walletNumber[i];
        const existingWallet = await prisma.wallet.findUnique({ where: { walletNumber: walletNum } });
        if (existingWallet) {
        console.log("Wallet already exists, skipping seed");
        continue;
        }
        await prisma.wallet.create({
        data: {
            walletNumber: walletNum,
            points: points[i],
        }
        });
        console.log("Wallet created:", { walletNumber: walletNum, points: points[i] });
    }
}


async function seedCustomer(): Promise<void> {
    const customerName = ["John Doe", "Bob Smith", "Alice Jones", "Simon Baker", "Karen Pots"];
    const customerEmail = ["JohnDoe@email.com", "BobSmith@email.com", "AliceJones@email.com", "SimonBaker@email.com", "KarenPots@email.com"]
    const customerId = [
      "2n3ij4n3-dcm7-32mc-m4k6-23n4k5m6c7v8", "3m4n5b6v-c7d8-e9f0-g1h2-34j5k6l7m8n9", 
      "4o5p6q7r-s8t9-u0v1-w2x3-45y6z7a8b9c0", "5d6e7f8g-h9i0-j1k2-l3m4-56n7o8p9q0r1", 
      "6s7t8u9v-w0x1-y2z3-a4b5-67c8d9e0f1g2"
    ];
    const phoneNumber = ["+31 6 34567890", "0631231231", "020-2334455", "+31 6 98765432", "06 13141516"];
    const customerPassword = ["John@Doe1", "Bob@Smith1", "Alice@Jones1", "Simon@Baker1", "Karen@Pots1"];

     for (let i = 0; i < customerEmail.length; i++){
    const existingCustomer = await prisma.customer.findUnique({where: { email: customerEmail[i] }});
    if (existingCustomer) {
        console.log("Customer already exists, skipping seed");
    }
    else
    {
        const customerPasswordHash = await bcrypt.hash(customerPassword[i], 10);
        await prisma.customer.create({
            data: {
                customerId: customerId[i],
                email: customerEmail[i],
                phoneNumber: phoneNumber[i],
                customerName: customerName[i],
                passwordHash: customerPasswordHash,
                walletNumber: walletNumber[i],
            }
        });
        console.log('Customer created');
        console.log({email: customerEmail[i], password: customerPassword[i], wallet: walletNumber[i] });
    }}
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
