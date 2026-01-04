import {
  PrismaClient,
  ProductState,
  PointActivityType,
  Status,
  Condition,
  DefectLevel,
  FabricTier,
  BrandTier,
  Gender,
  Category,
  Size,
  Brand,
} from "@prisma/client";
import bcrypt from "bcryptjs";
import * as fs from "fs";

const prisma = new PrismaClient();

function log(msg: string) {
  fs.appendFileSync("seed_log.txt", msg + "\n");
  console.log(msg);
}

async function main() {
  log("Starting seed script...");
  try {
    await seedUser();
  } catch (e: any) {
    log(`Error seeding user: ${e.message}`);
  }
  try {
    await seedWallet();
  } catch (e: any) {
    log(`Error seeding wallet: ${e.message}`);
  }
  try {
    await seedCustomer();
  } catch (e: any) {
    log(`Error seeding customer: ${e.message}`);
  }
  try {
    await seedBrands();
  } catch (e: any) {
    log(`Error seeding brands: ${e.message}`);
  }
  try {
    await seedColors();
  } catch (e: any) {
    log(`Error seeding colors: ${e.message}`);
  }
  try {
    await seedSubCategories();
  } catch (e: any) {
    log(`Error seeding subcategories: ${e.message}`);
  }
  try {
    await seedProduct();
  } catch (e: any) {
    log(`Error seeding product: ${e.message}`);
  }
  try {
    await seedSwap();
  } catch (e: any) {
    log(`Error seeding swap: ${e.message}`);
  }
  try {
    await seedGrade();
  } catch (e: any) {
    log(`Error seeding grade: ${e.message}`);
  }
  try {
    await seedPointActivities();
  } catch (e: any) {
    log(`Error seeding point activities: ${e.message}`);
  }
  try {
    await seedEvents();
  } catch (e: any) {
    log(`Error seeding events: ${e.message}`);
  }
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
const walletNumber = [
  "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e",
  "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6",
  "z9y8x7w6-v5u4-t3s2-r1q0-p9o8n7m6l5k4",
  "q1w2e3r4-t5y6-u7i8-o9p0-a1s2d3f4g5h6",
  "j1k2l3m4-n5b6-v7c8-x9z0-a1q2w3e4r5t6",
];
async function seedWallet(): Promise<void> {
  const points = [100, 200, 300, 400, 500];

  for (let i = 0; i < walletNumber.length; i++) {
    const walletNum = walletNumber[i];
    const existingWallet = await prisma.wallet.findUnique({
      where: { walletNumber: walletNum },
    });
    if (existingWallet) {
      console.log("Wallet already exists, skipping seed");
      continue;
    }
    await prisma.wallet.create({
      data: {
        walletNumber: walletNum,
        points: points[i],
      },
    });
    console.log("Wallet created:", {
      walletNumber: walletNum,
      points: points[i],
    });
  }
}

const customerId = [
  "2n3ij4n3-dcm7-32mc-m4k6-23n4k5m6c7v8",
  "3m4n5b6v-c7d8-e9f0-g1h2-34j5k6l7m8n9",
  "4o5p6q7r-s8t9-u0v1-w2x3-45y6z7a8b9c0",
  "5d6e7f8g-h9i0-j1k2-l3m4-56n7o8p9q0r1",
  "6s7t8u9v-w0x1-y2z3-a4b5-67c8d9e0f1g2",
];
async function seedCustomer(): Promise<void> {
  const customerName = [
    "John Doe",
    "Bob Smith",
    "Alice Jones",
    "Simon Baker",
    "Karen Pots",
  ];
  const customerEmail = [
    "JohnDoe@email.com",
    "BobSmith@email.com",
    "AliceJones@email.com",
    "SimonBaker@email.com",
    "KarenPots@email.com",
  ];
  const phoneNumber = [
    "+31 6 34567890",
    "0631231231",
    "020-2334455",
    "+31 6 98765432",
    "06 13141516",
  ];
  const customerPassword = [
    "John@Doe1",
    "Bob@Smith1",
    "Alice@Jones1",
    "Simon@Baker1",
    "Karen@Pots1",
  ];

  for (let i = 0; i < customerEmail.length; i++) {
    const existingCustomer = await prisma.customer.findUnique({
      where: { email: customerEmail[i] },
    });
    if (existingCustomer) {
      console.log("Customer already exists, skipping seed");
    } else {
      const customerPasswordHash = await bcrypt.hash(customerPassword[i], 10);
      await prisma.customer.create({
        data: {
          customerId: customerId[i],
          email: customerEmail[i],
          phoneNumber: phoneNumber[i],
          customerName: customerName[i],
          passwordHash: customerPasswordHash,
          walletNumber: walletNumber[i],
        },
      });
      console.log("Customer created");
      console.log({
        email: customerEmail[i],
        password: customerPassword[i],
        wallet: walletNumber[i],
      });
    }
  }
}

const brandsList = [
  "Chanel",
  "Gucci",
  "Prada",
  "Louis Vuitton",
  "The North Face",
  "Patagonia",
  "Nike",
  "Adidas",
  "Zara",
  "H&M",
  "Uniqlo",
  "Primark",
  "Shein",
];

const colorsList = [
  "Black",
  "White",
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Purple",
  "Pink",
  "Orange",
  "Grey",
];

const colorCodes: Record<string, string> = {
  Black: "#000000",
  White: "#FFFFFF",
  Red: "#FF0000",
  Blue: "#0000FF",
  Green: "#008000",
  Yellow: "#FFFF00",
  Purple: "#800080",
  Pink: "#FFC0CB",
  Orange: "#FFA500",
  Grey: "#808080",
  Lavender: "#E6E6FA",
  Mint: "#98FF98",
  GrayBlue: "#8A9EA8",
};

const locations = [
  "123 Swap St",
  "456 Exchange Ave",
  "789 Trade Blvd",
  "321 Barter Ln",
  "654 Commerce Rd",
];

async function seedProduct(): Promise<void> {
  // Assigning to the first wallet for simplicity

  const categories = Object.values(Category);

  for (const category of categories) {
    if (typeof category !== "string") continue;

    log(`Seeding category: ${category}`);

    const subCategories = await prisma.subCategory.findMany({
      where: { category: category as Category },
    });

    for (let i = 1; i <= 5; i++) {
      const productCode = `${category.toLowerCase().replace(/_/g, "-")}-${i}`;

      const existingProduct = await prisma.product.findUnique({
        where: { licensePlate: productCode },
      });

      if (existingProduct) {
        if (!existingProduct.subCategoryId && subCategories.length > 0) {
          const randomSub =
            subCategories[Math.floor(Math.random() * subCategories.length)];
          await prisma.product.update({
            where: { licensePlate: productCode },
            data: { subCategoryId: randomSub.id },
          });
          log(
            `Updated existing product ${productCode} with subcategory ${randomSub.name}`
          );
        } else {
          log(`Product ${productCode} already exists, skipping`);
        }
        continue;
      }

      const randomBrandName =
        brandsList[Math.floor(Math.random() * brandsList.length)];
      const randomColorName =
        colorsList[Math.floor(Math.random() * colorsList.length)];
      const randomLocation =
        locations[Math.floor(Math.random() * locations.length)];
      const randomPrice = Math.floor(Math.random() * 200) + 10;
      const randomSize =
        Object.values(Size)[
          Math.floor(Math.random() * Object.values(Size).length)
        ];
      const randomCondition =
        Object.values(Condition)[
          Math.floor(Math.random() * Object.values(Condition).length)
        ];
      const randomGender =
        Object.values(Gender)[
          Math.floor(Math.random() * Object.values(Gender).length)
        ];
      const randomStatus =
        Object.values(Status)[
          Math.floor(Math.random() * Object.values(Status).length)
        ];
      const randomWallet =
        walletNumber[Math.floor(Math.random() * walletNumber.length)];

      const productName = `${randomBrandName} ${category} ${i}`;

      // Find brand ID - brand should exist because seedBrands runs first
      const brand = await prisma.brand.findFirst({
        where: { name: randomBrandName },
      });

      let subCategoryId: string | undefined;
      if (subCategories.length > 0) {
        const randomSub =
          subCategories[Math.floor(Math.random() * subCategories.length)];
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
          pictures: [
            "https://cdn.deporvillage.com/cdn-cgi/image/h=605,w=484,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/TNF-NF0A88TX21L_001.jpg",
          ],
          gender: randomGender,
          size: randomSize as Size,
          category: category as Category,
          subCategoryId,
          address: randomLocation,
          walletNumber: randomWallet,
          status: randomStatus,
          colors: {
            create: {
              name: randomColorName,
              colorCode: colorCode,
            },
          },
        };

        if (brand) {
          productData.brandId = brand.id;
        }

        const product = await prisma.product.create({
          data: productData,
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
  const productCodes = await prisma.product.findMany({
    select: { licensePlate: true },
    take: 10,
  });

  for (let i = 0; i < productCodes.length; i++) {
    const code = productCodes[i];
    const swap = await prisma.swap.create({
      data: {
        productLicensePlate: code.licensePlate,
        buyerId: customerId[Math.floor(Math.random() * customerId.length)],
        swapTime: new Date(),
      },
    });

    log("Swap created");
    log(
      JSON.stringify({
        swapId: swap.swapId,
        productLicensePlate: swap.productLicensePlate,
      })
    );
  }
}

async function seedPointActivities(): Promise<void> {
  const now = new Date();
  for (let i = 0; i < 100; i++) {
    const randomWallet =
      walletNumber[Math.floor(Math.random() * walletNumber.length)];
    const randomPoints = Math.floor(Math.random() * 300) - 100;
    const randomType =
      Object.values(PointActivityType)[
        Math.floor(Math.random() * Object.values(PointActivityType).length)
      ];
    const titleOptions = [
      "Earned from Swap",
      "Redeemed for Discount",
      "Bonus Points",
      "Points Deduction",
      "Referral Bonus",
      "Event Participation",
      "Monthly Reward",
      "Loyalty Points",
      "Seasonal Promotion",
      "Feedback Reward",
    ];
    const randomTitle =
      titleOptions[Math.floor(Math.random() * titleOptions.length)];
    const randomTimestamp = new Date(
      now.getTime() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000
    );

    await prisma.pointActivity.create({
      data: {
        walletNumber: randomWallet,
        points: randomPoints,
        title: randomTitle,
        type: randomType,
        timestamp: randomTimestamp,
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
        description:
          "Guided tour through the gallery district with focus on sustainable fashion.",
        startTime: new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          16,
          0
        ),
        endTime: new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          17,
          30
        ),
        location: "Gallery District",
        imageUrl:
          "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg",
      },
      {
        title: "Downtown Clothing Swap",
        description:
          "Bring your clothes and swap them with others in the community.",
        startTime: new Date(
          nextWeek.getFullYear(),
          nextWeek.getMonth(),
          nextWeek.getDate(),
          14,
          0
        ),
        endTime: new Date(
          nextWeek.getFullYear(),
          nextWeek.getMonth(),
          nextWeek.getDate(),
          18,
          0
        ),
        location: "Community Center, Downtown",
        imageUrl:
          "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg",
      },
      {
        title: "Sustainable Fashion Meetup",
        description:
          "Meet like-minded people and discuss sustainable fashion trends.",
        startTime: new Date(
          twoWeeks.getFullYear(),
          twoWeeks.getMonth(),
          twoWeeks.getDate(),
          19,
          0
        ),
        endTime: new Date(
          twoWeeks.getFullYear(),
          twoWeeks.getMonth(),
          twoWeeks.getDate(),
          21,
          0
        ),
        location: "Swap Club HQ",
        imageUrl:
          "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
      },
    ],
  });

  log("Events created.");
}

async function seedSubCategories(): Promise<void> {
  const clothing = [
    "Dresses",
    "Knitwear & Cardigans",
    "Sweatshirts & Hoodies",
    "Trousers",
    "Jeans",
    "Jackets & Blazers",
    "Coats",
    "T-shirts & Tops",
    "Shirts & Blouses",
    "Skirts",
    "Sportswear",
    "Jumpsuits",
    "Swimwear",
    "Shorts",
    "Underwear",
    "Nightwear & Loungewear",
    "Socks & Tights",
  ];
  const shoes = ["Trainers", "Boots", "Sandals", "Loafers", "Slippers"];

  const accessories = [
    "Bags",
    "Belts",
    "Hats",
    "Scarves",
    "Gloves",
    "Jewelry",
    "Watches",
    "Sunglasses",
  ];
  const booksAndGames = [
    "Fiction",
    "Non-fiction",
    "Textbooks",
    "Board Games",
    "Video Games",
    "Puzzles",
  ];
  const cosmetics = [
    "Makeup",
    "Skincare",
    "Haircare",
    "Fragrance",
    "Tools & Brushes",
  ];
  const houseItems = [
    "Decor",
    "Kitchen",
    "Bedding",
    "Bath",
    "Lighting",
    "Storage",
  ];
  const kids = [
    "Toys",
    "Baby Clothes",
    "School Supplies",
    "Strollers",
    "Car Seats",
  ];

  // Seed clothing
  for (const name of clothing) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.CLOTHING },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.CLOTHING },
      });
    }
  }

  // Seed shoes
  for (const name of shoes) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.SHOES },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.SHOES },
      });
    }
  }

  // Seed accessories
  for (const name of accessories) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.ACCESSORIES },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.ACCESSORIES },
      });
    }
  }

  // Seed books and games
  for (const name of booksAndGames) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.BOOKS_AND_GAMES },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.BOOKS_AND_GAMES },
      });
    }
  }

  // Seed cosmetics
  for (const name of cosmetics) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.COSMETICS },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.COSMETICS },
      });
    }
  }

  // Seed house items
  for (const name of houseItems) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.HOUSE_ITEMS },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.HOUSE_ITEMS },
      });
    }
  }

  // Seed kids
  for (const name of kids) {
    const exists = await prisma.subCategory.findFirst({
      where: { name, category: Category.KIDS },
    });
    if (!exists) {
      await prisma.subCategory.create({
        data: { name, category: Category.KIDS },
      });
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
  const tier0Brands = [
    "Chanel",
    "Dior",
    "Hermès",
    "Louis Vuitton",
    "Gucci",
    "Prada",
    "Valentino",
    "Saint Laurent",
    "Balenciaga",
    "Loewe",
    "Bottega Veneta",
    "Fendi",
    "Celine",
    "Givenchy",
    "Alexander McQueen",
    "Tom Ford",
    "Viktor & Rolf",
    "Oscar de la Renta",
    "Dolce & Gabbana",
    "Christian Louboutin",
    "Jacquemus",
    "Schiaparelli",
    "Elie Saab",
    "Zuhair Murad",
    "Maison Rabih Kayrouz",
    "Jean Paul Gaultier",
    "Azzedine Alaïa",
    "Armani Privé",
    "Giambattista Valli",
    "Ralph & Russo",
    "Maison Franck Sorbier",
    "Atelier Versace",
    "Giorgio Armani Privé",
    "Valentino Garavani",
    "Georges Hobeika",
    "Alexandre Vauthier",
    "Brioni",
    "Tony Ward",
    "Cartier",
    "Boucheron",
    "Van Cleef & Arpels",
    "Tiffany & Co.",
    "Valextra",
    "Moynat",
    "Arc'teryx",
    "Mammut",
    "Norrøna",
    "Peak Performance",
    "KJUS",
    "Houdini Sportswear",
    "Moncler Grenoble",
    "Canada Goose",
    "Black Diamond Equipment",
    "Salomon Advanced",
    "Haglöfs High Performance",
    "Rapha",
    "On Running High Performance",
    "Rossignol Premium",
    "Burton [AK]",
    "Ortovox",
    "Helly Hansen Pro",
    "Y-3 Sport",
    "The North Face Summit Series",
  ];

  const tier1Brands = [
    "Burberry",
    "Balmain",
    "Giorgio Armani",
    "Brunello Cucinelli",
    "Salvatore Ferragamo",
    "Max Mara",
    "Miu Miu",
    "Jil Sander",
    "Maison Margiela",
    "Dries Van Noten",
    "Stella McCartney",
    "RVDK Ronald van der Kemp",
    "Peet Dullaert",
    "Carolina Herrera",
    "Moschino",
    "Lanvin",
    "Emilio Pucci",
    "Alberta Ferretti",
    "Chloé",
    "Etro",
    "Marni",
    "Missoni",
    "The North Face",
    "Salomon",
    "Columbia Titanium",
    "Icebreaker",
    "Fjällräven",
    "Helly Hansen",
    "Jack Wolfskin",
    "Millet",
    "Osprey",
    "Dynafit",
    "Scarpa",
    "La Sportiva",
    "Merrell",
    "Lowa",
    "Berghaus",
    "Odlo",
    "Montane",
    "Deuter",
    "Vaude",
    "Lowe Alpine",
  ];

  const tier2Brands = [
    "Acne Studios",
    "Sandro",
    "Maje",
    "A.P.C.",
    "Ganni",
    "The Kooples",
    "Isabel Marant",
    "AllSaints",
    "Hugo Boss",
    "Paul Smith",
    "Ted Baker",
    "Karl Lagerfeld",
    "Diesel",
    "Zadig & Voltaire",
    "Vivienne Westwood",
    "Reformation",
    "Rag & Bone",
    "Theory",
    "Vince",
    "Akris Punto",
    "Baume",
    "Sandro Homme",
    "Mackage",
    "Reiss Men",
    "Whistles",
    "Scotch & Soda",
    "G-Star RAW",
    "Denham",
    "Mr Marvis",
    "OGER",
    "Fabienne Chapot",
    "Stieglitz",
    "Summum",
    "Love Stories",
    "Van Gils",
    "Floris van Bommel",
    "Patta",
    "Daily Paper",
    "Filling Pieces",
    "Olaf Hussein",
    "The New Originals",
    "Smib",
    "BALR.",
    "Applied Art Forms",
    "Nike ACG",
    "Adidas TERREX",
    "Puma SE Premium",
    "ASICS",
    "New Balance",
    "Saucony",
    "HOKA ONE ONE",
    "Reebok",
    "Under Armour",
    "Gymshark",
    "Lululemon",
    "Sweaty Betty",
    "Castore",
    "Superdry Sport",
    "2XU",
    "Altra",
    "Mizuno",
    "Brooks Running",
    "Karhu",
    "Odlo Performance",
    "Patagonia",
  ];

  const tier3Brands = [
    "COS",
    "& Other Stories",
    "Arket",
    "Massimo Dutti",
    "Reiss",
    "Sézane",
    "Club Monaco",
    "Ba&sh",
    "Filippa K",
    "Closed",
    "Tiger of Sweden",
    "Samsøe Samsøe",
    "Minimum",
    "Selected Femme",
    "Selected Homme",
    "Part Two",
    "Marimekko",
    "Deha",
    "Lili Sidonio",
    "COS Mens",
    "America Today",
    "Cast Iron",
    "Chasin'",
    "Garcia",
    "PME Legend",
    "Vanguard",
    "Claudia Sträter",
    "By-Bar",
    "NIKKIE",
    "King Louie",
    "State of Art",
    "Profuomo",
    "Vanilia",
    "Suitsupply",
    "Vintage Stores NL",
    "Episode",
    "Marbles Vintage",
    "Zipper",
    "Bij Ons Vintage",
    "Handmade Artisans NL",
    "MUD Jeans",
    "Kings of Indigo",
    "Kuyichi",
    "Unrecorded",
    "O My Bag",
    "Peterson Stoop",
    "Goat Organic Apparel",
    "Zazi Vintage",
    "Alchemist",
    "Armedangels",
    "Veja",
    "People Tree",
    "Arket Sustainable Line",
    "Picture Organic Clothing",
    "Tentree Active",
    "Girlfriend Collective",
    "Organic Basics Active",
    "ARKET Sports",
    "COS Active",
    "Decathlon Eco Design",
    "Röhnisch",
    "Björn Borg",
    "Kari Traa",
    "Odlo Sustainable Lines",
    "Fabletics",
    "TALA",
    "Rab",
    "Houdini",
    "Vaude Green Shape",
    "ARKET Mens",
    "Peak Performance Lower",
    "On Running",
    "Columbia Eco",
  ];

  const tier4Brands = [
    "Zara",
    "Pull&Bear",
    "Bershka",
    "Stradivarius",
    "Oysho",
    "H&M",
    "Monki",
    "Weekday",
    "New Look",
    "Mango",
    "C&A",
    "WE Fashion",
    "Shoeby",
    "Uniqlo",
    "Gap",
    "Forever 21",
    "Reserved",
    "Cropp",
    "Mohito",
    "Sinsay",
    "New Yorker",
    "Peacocks",
    "Terranova",
    "Takko Fashion",
    "Camaïeu",
    "Dorothy Perkins",
    "Adidas",
    "Nike",
    "Puma",
    "Decathlon Quechua",
    "Decathlon Domyos",
    "Decathlon Wedze",
    "Decathlon Kalenji",
    "Columbia Sportswear",
    "Regatta Great Outdoors",
    "Craghoppers",
    "Mountain Warehouse",
    "Trespass",
    "Slazenger",
    "Everlast",
    "Umbro",
    "Kappa",
    "Lotto",
    "Diadora",
    "Champion",
    "Joma",
  ];

  const tier5Brands = [
    "Primark",
    "Zeeman",
    "Wibra",
    "Scapino",
    "Bristol",
    "HEMA",
    "Lidl Fashion",
    "Aldi Fashion",
    "Pepco",
    "George at ASDA",
    "F&F Tesco",
    "Tu at Sainsbury's",
    "Shein",
    "Temu",
    "Wish",
    "AliExpress",
    "Primadonna Collection",
    "Decathlon",
    "Inextenso",
    "Lupilu",
    "Livergy",
    "Esmara",
    "Crane",
    "Tchibo",
    "KiK",
    "Pep&Co",
    "Active Touch",
    "Esmara Sport",
    "Livergy Active",
    "Quechua Cheap Lines",
    "Dunlop Sport Apparel",
    "Karrimor",
    "Everlast Budget",
    "Lonsdale",
    "USA Pro",
    "Primark Active",
    "F&F Active",
    "George Active",
    "Tu Active",
    "Aldi Performance Cycling",
    "KiK Sports Apparel",
    "Pepco Sports",
    "Intersport Private Label",
    "Sprandi",
    "Decathlon Basic Lines",
    "Sports Direct Budget",
  ];

  const allBrands = [
    ...tier0Brands.map((name) => ({ name, tier: BrandTier.TIER_0 })),
    ...tier1Brands.map((name) => ({ name, tier: BrandTier.TIER_1 })),
    ...tier2Brands.map((name) => ({ name, tier: BrandTier.TIER_2 })),
    ...tier3Brands.map((name) => ({ name, tier: BrandTier.TIER_3 })),
    ...tier4Brands.map((name) => ({ name, tier: BrandTier.TIER_4 })),
    ...tier5Brands.map((name) => ({ name, tier: BrandTier.TIER_5 })),
  ];

  for (const b of allBrands) {
    const exists = await prisma.brand.findFirst({ where: { name: b.name } });
    if (!exists) {
      await prisma.brand.create({
        data: {
          name: b.name,
          brandTier: b.tier,
        },
      });
    } else {
      await prisma.brand.update({
        where: { id: exists.id },
        data: { brandTier: b.tier },
      });
    }
  }
  log("Brands seeded.");
}
