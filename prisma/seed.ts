import { PrismaClient, ProductState, PointActivityType, Status, Condition, DefectLevel, FabricTier, BrandTier, Gender, Category, Size, Brand } from "@prisma/client";
import bcrypt from "bcryptjs";
import * as fs from 'fs';

const prisma = new PrismaClient();

function log(msg: string) {
  fs.appendFileSync('seed_log.txt', msg + '\n');
  console.log(msg);
}

async function main() {
  log("Starting seed script...");
  try { await seedUser(); } catch (e: any) { log(`Error seeding user: ${e.message}`); }
  try { await seedWallet(); } catch (e: any) { log(`Error seeding wallet: ${e.message}`); }
  try { await seedCustomer(); } catch (e: any) { log(`Error seeding customer: ${e.message}`); }
  try { await seedBrands(); } catch (e: any) { log(`Error seeding brands: ${e.message}`); }
  try { await seedColors(); } catch (e: any) { log(`Error seeding colors: ${e.message}`); }
  try { await seedSubCategories(); } catch (e: any) { log(`Error seeding subcategories: ${e.message}`); }
  try { await seedProduct(); } catch (e: any) { log(`Error seeding product: ${e.message}`); }
  try { await seedSwap(); } catch (e: any) { log(`Error seeding swap: ${e.message}`); }
  try { await seedGrade(); } catch (e: any) { log(`Error seeding grade: ${e.message}`); }
  try { await seedPointActivities(); } catch (e: any) { log(`Error seeding point activities: ${e.message}`); }
  try { await seedEvents(); } catch (e: any) { log(`Error seeding events: ${e.message}`); }
}

main()
  .catch((e) => {
    log(JSON.stringify(e));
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
    log("Admin already exists, skipping seed");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await prisma.user.create({
    data: {
      userId: "1",
      email,
      userName: "Swapclub Admin",
      passwordHash,
      permissionLevel: 1,
    },
  });

  log("Admin user created:");
  log(JSON.stringify({ email: admin.email }));
}

async function seedWallet(): Promise<void> {
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
  const points = 58;

  const existingWallet = await prisma.wallet.findUnique({
    where: { walletNumber },
  });

  if (existingWallet) {
    log("Wallet already exists, skipping seed");
    return;
  }

  const wallet = await prisma.wallet.create({
    data: {
      walletNumber,
      points,
    },
  });

  log("Wallet created");
  log(JSON.stringify({ WalletNumber: wallet.walletNumber, Points: wallet.points }));
}

async function seedCustomer(): Promise<void> {
  const email = "JohnDoe@email.com";
  const customerPassword = "John@Doe1";
  const customerWallet = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const existingCustomer = await prisma.customer.findUnique({
    where: { email },
  });

  if (existingCustomer) {
    log("Customer already exists, skipping seed");
    return;
  }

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

  log('Customer created');
  log(JSON.stringify({ email: email, password: customerPassword, wallet: customerWallet }));
}

const brandsList = [
  "The North Face", "Patagonia", "Nike", "Adidas", "Levi's", "Zara", "H&M", "Uniqlo", "Gucci", "Supreme"
];

const colorsList = [
  "Black", "White", "Red", "Blue", "Green", "Yellow", "Purple", "Pink", "Orange", "Grey"
];

const colorCodes: Record<string, string> = {
  "Black": "#000000",
  "White": "#FFFFFF",
  "Red": "#FF0000",
  "Blue": "#0000FF",
  "Green": "#008000",
  "Yellow": "#FFFF00",
  "Purple": "#800080",
  "Pink": "#FFC0CB",
  "Orange": "#FFA500",
  "Grey": "#808080",
  "Lavender": "#E6E6FA",
  "Mint": "#98FF98",
  "GrayBlue": "#8A9EA8"
};

const locations = [
  "123 Swap St", "456 Exchange Ave", "789 Trade Blvd", "321 Barter Ln", "654 Commerce Rd"
];

async function seedProduct(): Promise<void> {
  const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

  const categories = Object.values(Category);

  for (const category of categories) {
    if (typeof category !== 'string') continue;

    log(`Seeding category: ${category}`);

    const subCategories = await prisma.subCategory.findMany({
      where: { category: category as Category },
    });

    for (let i = 1; i <= 5; i++) {
      const productCode = `${category.toLowerCase().replace(/_/g, '-')}-${i}`;

      const existingProduct = await prisma.product.findUnique({
        where: { licensePlate: productCode },
      });

      if (existingProduct) {
        if (!existingProduct.subCategoryId && subCategories.length > 0) {
          const randomSub = subCategories[Math.floor(Math.random() * subCategories.length)];
          await prisma.product.update({
            where: { licensePlate: productCode },
            data: { subCategoryId: randomSub.id }
          });
          log(`Updated existing product ${productCode} with subcategory ${randomSub.name}`);
        } else {
          log(`Product ${productCode} already exists, skipping`);
        }
        continue;
      }

      const randomBrandName = brandsList[Math.floor(Math.random() * brandsList.length)];
      const randomColorName = colorsList[Math.floor(Math.random() * colorsList.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      const randomPrice = Math.floor(Math.random() * 200) + 10;
      const randomSize = Object.values(Size)[Math.floor(Math.random() * Object.values(Size).length)];
      const randomCondition = Object.values(Condition)[Math.floor(Math.random() * Object.values(Condition).length)];
      const randomGender = Object.values(Gender)[Math.floor(Math.random() * Object.values(Gender).length)];

      const productName = `${randomBrandName} ${category} ${i}`;

      // Find brand ID - brand should exist because seedBrands runs first
      const brand = await prisma.brand.findFirst({ where: { name: randomBrandName } });

      let subCategoryId: string | undefined;
      if (subCategories.length > 0) {
        const randomSub = subCategories[Math.floor(Math.random() * subCategories.length)];
        subCategoryId = randomSub.id;
      }

      // Prepare color
      const colorCode = colorCodes[randomColorName] || "#000000";

      try {
        const productData: any = {
          licensePlate: productCode,
          name: productName,
          description: `This is a unique ${randomColorName.toLowerCase()} ${category.toLowerCase()} from ${randomBrandName}.`,
          gradedBy: "1",
          price: randomPrice,
          pictures: ["https://cdn.deporvillage.com/cdn-cgi/image/h=605,w=484,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/TNF-NF0A88TX21L_001.jpg"],
          gender: randomGender,
          size: randomSize as Size,
          category: category as Category,
          subCategoryId,
          address: randomLocation,
          walletNumber: walletNumber,
          status: Status.IN_STOCK,
          colors: {
            create: {
              name: randomColorName,
              colorCode: colorCode
            }
          }
        };

        if (brand) {
          productData.brandId = brand.id;
        }

        const product = await prisma.product.create({
          data: productData
        });

        await prisma.grade.create({
          data: {
            productLicensePlate: productCode,
            gradedByUserId: "1",
            gradeDate: new Date(),
            condition: randomCondition as Condition,
            defectLevel: DefectLevel.NONE,
            fabricTier: FabricTier.TIER_1,
            brandTier: BrandTier.TIER_1,
            productState: ProductState.GRADED,
            basePoints: Math.floor(Math.random() * 100),
            totalMultiplier: 1.0,
            finalScore: Math.floor(Math.random() * 100),
            formula: "basePoints * totalMultiplier",
            answers: {},
            selections: [],
          },
        });

        log(`Created product: ${product.licensePlate}`);

      } catch (error: any) {
        log(`Failed to seed product ${productCode}: ${error.message}`);
        log(JSON.stringify(error, null, 2));
      }
    }
  }
}

async function seedGrade(): Promise<void> {
  log("Grades are now seeded within seedProduct.");
}

async function seedSwap(): Promise<void> {
  const productCode = "clothing-1";

  const existingSwap = await prisma.swap.findFirst({
    where: { productLicensePlate: productCode },
  });

  if (existingSwap) {
    log("Swap already exists, skipping seed");
    return;
  }

  const product = await prisma.product.findUnique({ where: { licensePlate: productCode } });
  if (!product) {
    log(`Product ${productCode} not found for swap, skipping seedSwap`);
    return;
  }

  const swap = await prisma.swap.create({
    data: {
      productLicensePlate: productCode,
      buyerId: "1",
      swapTime: new Date(),
    },
  });

  log("Swap created");
  log(JSON.stringify({
    swapId: swap.swapId,
    productLicensePlate: swap.productLicensePlate,
  }));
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

  log("PointActivities created.");
}

async function seedEvents(): Promise<void> {
  const existingEvents = await prisma.event.findMany();

  if (existingEvents.length > 0) {
    log("Events already exist, skipping seed");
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

  log("Events created.");
}

async function seedSubCategories(): Promise<void> {
  const clothing = [
    "Dresses", "Knitwear & Cardigans", "Sweatshirts & Hoodies", "Trousers", "Jeans",
    "Jackets & Blazers", "Coats", "T-shirts & Tops", "Shirts & Blouses", "Skirts",
    "Sportswear", "Jumpsuits", "Swimwear", "Shorts", "Underwear", "Nightwear & Loungewear",
    "Socks & Tights"
  ];
  const shoes = [
    "Trainers", "Boots", "Sandals", "Loafers", "Slippers"
  ];

  const accessories = [
    "Bags", "Belts", "Hats", "Scarves", "Gloves", "Jewelry", "Watches", "Sunglasses"
  ];
  const booksAndGames = [
    "Fiction", "Non-fiction", "Textbooks", "Board Games", "Video Games", "Puzzles"
  ];
  const cosmetics = [
    "Makeup", "Skincare", "Haircare", "Fragrance", "Tools & Brushes"
  ];
  const houseItems = [
    "Decor", "Kitchen", "Bedding", "Bath", "Lighting", "Storage"
  ];
  const kids = [
    "Toys", "Baby Clothes", "School Supplies", "Strollers", "Car Seats"
  ];

  // Seed clothing
  for (const name of clothing) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.CLOTHING } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.CLOTHING } });
    }
  }

  // Seed shoes
  for (const name of shoes) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.SHOES } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.SHOES } });
    }
  }

  // Seed accessories
  for (const name of accessories) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.ACCESSORIES } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.ACCESSORIES } });
    }
  }

  // Seed books and games
  for (const name of booksAndGames) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.BOOKS_AND_GAMES } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.BOOKS_AND_GAMES } });
    }
  }

  // Seed cosmetics
  for (const name of cosmetics) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.COSMETICS } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.COSMETICS } });
    }
  }

  // Seed house items
  for (const name of houseItems) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.HOUSE_ITEMS } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.HOUSE_ITEMS } });
    }
  }

  // Seed kids
  for (const name of kids) {
    const exists = await prisma.subCategory.findFirst({ where: { name, category: Category.KIDS } });
    if (!exists) {
      await prisma.subCategory.create({ data: { name, category: Category.KIDS } });
    }
  }
  log("SubCategories seeded.");
}

async function seedColors(): Promise<void> {
  // Using the new colorCodes map to keep things consistent
  const colorsData = [
    { name: "Lavender", code: "#E6E6FA" },
    { name: "Blue", code: "#0000FF" },
    { name: "Pink", code: "#FFC0CB" },
    { name: "Mint", code: "#98FF98" },
    { name: "Green", code: "#008000" },
    { name: "Red", code: "#FF0000" },
    { name: "Yellow", code: "#FFFF00" },
    { name: "Gray", code: "#808080" },
    { name: "GrayBlue", code: "#8A9EA8" },
  ];

  for (const c of colorsData) {
    const exists = await prisma.color.findFirst({ where: { name: c.name } });
    if (!exists) {
      await prisma.color.create({ data: { name: c.name, colorCode: c.code } });
    }
  }
  log("Colors seeded.");
}

async function seedBrands(): Promise<void> {
  // Parsing brand descriptions from stepLibrary.ts to create brands
  const brandData = [
    { name: "Chanel", categories: [Category.CLOTHING, Category.SHOES, Category.ACCESSORIES] },
    { name: "Hermès", categories: [Category.CLOTHING, Category.ACCESSORIES] },
    { name: "Dior", categories: [Category.CLOTHING, Category.SHOES, Category.ACCESSORIES] },
    { name: "Louis Vuitton", categories: [Category.CLOTHING, Category.SHOES, Category.ACCESSORIES] },
    { name: "Gucci", categories: [Category.CLOTHING, Category.SHOES, Category.ACCESSORIES] },
    { name: "Burberry", categories: [Category.CLOTHING] },
    { name: "Salvatore Ferragamo", categories: [Category.SHOES] },
    { name: "Oscar de la Renta", categories: [Category.CLOTHING] },
    { name: "Chloé", categories: [Category.CLOTHING] },
    { name: "Etro", categories: [Category.CLOTHING] },
    { name: "Acne Studios", categories: [Category.CLOTHING] },
    { name: "Sandro", categories: [Category.CLOTHING] },
    { name: "Hugo Boss", categories: [Category.CLOTHING] },
    { name: "Floris van Bommel", categories: [Category.SHOES] },
    { name: "Filling Pieces", categories: [Category.SHOES] },
    { name: "COS", categories: [Category.CLOTHING] },
    { name: "Tiger of Sweden", categories: [Category.CLOTHING] },
    { name: "Samsøe Samsøe", categories: [Category.CLOTHING] },
    { name: "Suitsupply", categories: [Category.CLOTHING] },
    { name: "Veja", categories: [Category.SHOES] },
    { name: "Zara", categories: [Category.CLOTHING, Category.SHOES] },
    { name: "H&M", categories: [Category.CLOTHING, Category.SHOES] },
    { name: "Mango", categories: [Category.CLOTHING] },
    { name: "Uniqlo", categories: [Category.CLOTHING] },
    { name: "Reserved", categories: [Category.CLOTHING] },
    { name: "Primark", categories: [Category.CLOTHING] },
    { name: "Scapino", categories: [Category.SHOES] },
    { name: "Decathlon", categories: [Category.CLOTHING, Category.SHOES] },
    { name: "Zeeman", categories: [Category.CLOTHING] },
    { name: "Shein", categories: [Category.CLOTHING] },
    { name: "Arc'teryx", categories: [Category.CLOTHING] },
    { name: "Canada Goose", categories: [Category.CLOTHING] },
    { name: "Moncler Grenoble", categories: [Category.CLOTHING] },
    { name: "Schiaparelli", categories: [Category.CLOTHING] },
    { name: "The North Face", categories: [Category.CLOTHING] },
    { name: "Fjällräven", categories: [Category.CLOTHING] },
    { name: "Salomon", categories: [Category.SHOES] },
    { name: "Lululemon", categories: [Category.CLOTHING] },
    { name: "Patagonia", categories: [Category.CLOTHING] },
    { name: "New Balance", categories: [Category.SHOES] },
    { name: "Theory", categories: [Category.CLOTHING] },
    { name: "Gymshark", categories: [Category.CLOTHING] },
    { name: "On Running", categories: [Category.SHOES] },
    { name: "Girlfriend Collective", categories: [Category.CLOTHING] },
    { name: "COS Active", categories: [Category.CLOTHING] },
    { name: "Nike", categories: [Category.CLOTHING, Category.SHOES] },
    { name: "Adidas", categories: [Category.CLOTHING, Category.SHOES] },
    { name: "Primark Active", categories: [Category.CLOTHING] },
    { name: "Decathlon Basic", categories: [Category.CLOTHING] },
    { name: "Lidl Sport", categories: [Category.CLOTHING] },
    { name: "KiK", categories: [Category.CLOTHING] },
    { name: "George Active", categories: [Category.CLOTHING] },
    { name: "Levi's", categories: [Category.CLOTHING] },
    { name: "Supreme", categories: [Category.CLOTHING, Category.ACCESSORIES] },
  ];

  for (const b of brandData) {
    const exists = await prisma.brand.findFirst({ where: { name: b.name } });
    if (!exists) {
      await prisma.brand.create({
        data: {
          name: b.name,
          Category: b.categories
        }
      });
    }
  }
  log("Brands seeded.");
}
