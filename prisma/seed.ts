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
  const email = ["admin@swapclub.local", "volunteer@swapclub.local", "volunteer2@swapclub.local", "owner@swapclub.local"];
  const password = ["theSwapClub!@#", "volunteerPass1!", "volunteerPass2!", "ownerPass1!"];
  const permissionLevels = [1, 2, 2, 1];

  for (let i = 0; i < email.length; i++) {
  const existing = await prisma.user.findUnique({ where: { email: email[i] } });
  if (existing) {
    log("Admin already exists, skipping seed");
    return;
  }

  const passwordHash = await bcrypt.hash(password[i], 10);
  const admin = await prisma.user.create({
    data: {
      email: email[i],
      userName: email[i].split("@")[0],
      passwordHash,
      permissionLevel: permissionLevels[i],
    },
  });

  log("Admin user created:");
  log(JSON.stringify({ email: admin.email }));
}
}
async function seedWallet(): Promise<void> {
  const points = [60, 30, 24, 143, 356, 120, 80, 27, 5, 68];

  for (let i = 0; i < points.length; i++) {
    await prisma.wallet.create({
      data: {
        points: points[i],
      },
    });
    console.log("Wallet created:", {
      points: points[i],
    });
  }
}
async function seedCustomer(): Promise<void> {
  const customerName = [
    "John Doe",
    "Bob Smith",
    "Alice Jones",
    "Simon Baker",
    "Karen Pots",
    "Emily Clark",
    "Michael Brown",
    "Sarah Davis",
    "David Wilson",
    "Laura Johnson",
  ];
  const customerEmail = [
    "JohnDoe@email.com",
    "BobSmith@email.com",
    "AliceJones@email.com",
    "SimonBaker@email.com",
    "KarenPots@email.com",
    "EmilyClark@email.com",
    "MichaelBrown@email.com",
    "SarahDavis@email.com",
    "DavidWilson@email.com",
    "LauraJohnson@email.com",
  ];
  const phoneNumber = [
    "+31 6 34567890",
    "0631231231",
    "020-2334455",
    "+31 6 98765432",
    "06 13141516",
    "+31 20 5566778",
    "0617181920",
    "+31 6 11223344",
    "020-9988776",
    "+31 6 55664433",
  ];
  const customerPassword = [
    "John@Doe1",
    "Bob@Smith1",
    "Alice@Jones1",
    "Simon@Baker1",
    "Karen@Pots1",
    "Emily@Clark1",
    "Michael@Brown1",
    "Sarah@Davis1",
    "David@Wilson1",
    "Laura@Johnson1",
  ];
  const wallets = await prisma.wallet.findMany();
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
          email: customerEmail[i],
          phoneNumber: phoneNumber[i],
          customerName: customerName[i],
          passwordHash: customerPasswordHash,
          walletNumber: wallets[i].walletNumber,
        },
      });
      console.log("Customer created");
      console.log({
        email: customerEmail[i],
        password: customerPassword[i],
        wallet: wallets[i].walletNumber,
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
  const categories = Object.values(Category);
  const wallets = await prisma.wallet.findMany();

  if (wallets.length === 0) {
    log("No wallets found. Please seed wallets first.");
    return;
  }

  for (const category of categories) {
    if (typeof category !== "string") continue;

    log(`Seeding category: ${category}`);

    // Get subcategories for this specific category
    const subCategories = await prisma.subCategory.findMany({
      where: { category: category as Category },
    });

    for (let i = 0; i <= 10; i++) {
      const productCode = `${category.toLowerCase().replace(/_/g, "-")}-${i}`;
      const existingProduct = await prisma.product.findUnique({
        where: { licensePlate: productCode },
      });

      if (existingProduct) {
        if (!existingProduct.subCategoryId && subCategories.length > 0) {
          const randomSub = subCategories[Math.floor(Math.random() * subCategories.length)];
          await prisma.product.update({
            where: { licensePlate: productCode },
            data: { subCategoryId: randomSub.id },
          });
          log(`Updated ${productCode} with subcategory: ${randomSub.name}`);
        } else {
          log(`Product ${productCode} already exists, skipping.`);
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
      const randomStatus = Object.values(Status)[Math.floor(Math.random() * Object.values(Status).length)];
      const randomWallet = wallets[Math.floor(Math.random() * wallets.length)].walletNumber;

      const productName = `${randomBrandName} ${category} ${i}`;

      const brand = await prisma.brand.findFirst({
        where: { name: randomBrandName },
      });

      const colorCode = colorCodes[randomColorName] || "#000000";
      const randomSub = subCategories.length > 0 
        ? subCategories[Math.floor(Math.random() * subCategories.length)].id 
        : null;
      const users = await prisma.user.findMany();
      if (users.length === 0) {
        throw new Error("No users found to assign gradedByUserId");
      }
      const gradedBy = users[Math.floor(Math.random() * users.length)].userId;
      try {
        const product = await prisma.product.create({
          data: {
            licensePlate: productCode,
            name: productName,
            description: `This is a unique ${randomColorName.toLowerCase()} ${category.toLowerCase()} from ${randomBrandName}.`,
            gradedBy: gradedBy,
            price: randomPrice,
            pictures: [
              "https://cdn.deporvillage.com/cdn-cgi/image/h=605,w=484,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/TNF-NF0A88TX21L_001.jpg",
            ],
            gender: randomGender as Gender,
            size: randomSize as Size,
            category: category as Category,
            subCategoryId: randomSub,
            address: randomLocation,
            walletNumber: randomWallet,
            status: randomStatus as Status,
            brandId: brand?.id,
          },
        });

        await prisma.grade.create({
          data: {
            productLicensePlate: product.licensePlate,
            gradedByUserId: gradedBy,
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

        log(`Successfully created: ${product.licensePlate}`);
      } catch (error: any) {
        log(`Error seeding ${productCode}: ${error.message}`);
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
  const customerId = await prisma.customer.findMany({
    select: { customerId: true },
  });
  for (let i = 0; i < productCodes.length; i++) {
    const code = productCodes[i];
    const swap = await prisma.swap.create({
      data: {
        productLicensePlate: code.licensePlate,
        buyerId:
          customerId[Math.floor(Math.random() * customerId.length)].customerId,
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
  const wallets = await prisma.wallet.findMany();
  for (let i = 0; i < 100; i++) {
    const randomWallet =
      wallets[Math.floor(Math.random() * wallets.length)].walletNumber;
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
