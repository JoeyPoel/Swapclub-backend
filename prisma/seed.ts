import { PrismaClient, ProductState, PointActivityType, Status, Condition, DefectLevel, FabricTier, BrandTier, Gender, Category, Size, Brand } from "@prisma/client";
import bcrypt from "bcryptjs";
import * as fs from 'fs';
import * as crypto from 'crypto';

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
  try { await seedFAQ(); } catch (e: any) { log(`Error seeding FAQ: ${e.message}`); }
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

  for (let i = 0; i < customerEmail.length; i++) {
    const existingCustomer = await prisma.customer.findUnique({ where: { email: customerEmail[i] } });
    if (existingCustomer) {
      console.log("Customer already exists, skipping seed");
    }
    else {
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
      console.log({ email: customerEmail[i], password: customerPassword[i], wallet: walletNumber[i] });
    }
  }
}

const brandsList = [
  "Chanel", "Gucci", "Prada", "Louis Vuitton", "The North Face", "Patagonia", "Nike", "Adidas", "Zara", "H&M", "Uniqlo", "Primark", "Shein"
];

const allColors = [
  { name: "Black", code: "#000000" },
  { name: "White", code: "#FFFFFF" },
  { name: "Red", code: "#FF0000" },
  { name: "Blue", code: "#0000FF" },
  { name: "Green", code: "#008000" },
  { name: "Yellow", code: "#FFFF00" },
  { name: "Purple", code: "#800080" },
  { name: "Pink", code: "#FFC0CB" },
  { name: "Orange", code: "#FFA500" },
  { name: "Grey", code: "#808080" },
  { name: "Lavender", code: "#E6E6FA" },
  { name: "Mint", code: "#98FF98" },
  { name: "GrayBlue", code: "#8A9EA8" }
];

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
      const randomColorData = allColors[Math.floor(Math.random() * allColors.length)];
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
      // const colorCode = colorCodes[randomColorName] || "#000000"; // No longer needed



      try {
        const productData: any = {
          licensePlate: productCode,
          name: productName,
          description: `This is a unique ${randomColorData.name.toLowerCase()} ${category.toLowerCase()} from ${randomBrandName}.`,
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
            connect: {
              name: randomColorData.name
            }
          },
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
      buyerId: "2n3ij4n3-dcm7-32mc-m4k6-23n4k5m6c7v8",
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
        aboutText:
          "Do you enjoy visiting galleries but hesitate to step inside on your own?\nOr do you want to catch up on the latest exhibitions while meeting new people?",
        startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 16, 0),
        endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 30),
        location: "Gallery District",
        imageUrl: "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg",
        mapsUrl: "https://maps.app.goo.gl/2miN1AEcRY9CFhGKA",
        registrationUrl: "https://www.eventbrite.nl/o/the-swap-club-82398488963",
      },
      {
        title: "Downtown Clothing Swap",
        aboutText:
          "Bring your best pieces and discover new favorites. Swap in a relaxed community setting.",
        startTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 14, 0),
        endTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 18, 0),
        location: "Community Center, Downtown",
        imageUrl: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg",
        mapsUrl: "https://maps.app.goo.gl/2wxuVZPSzTENrB1s6",
        registrationUrl: "https://www.eventbrite.nl/o/the-swap-club-82398488963",
      },
      {
        title: "Sustainable Fashion Meetup",
        aboutText:
          "Meet like-minded people and discuss sustainable fashion trends.",
        startTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 19, 0),
        endTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 21, 0),
        location: "Swap Club HQ",
        imageUrl: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
        mapsUrl: "https://maps.app.goo.gl/x4rUX2FuiNQZaz8G9",
        registrationUrl: "https://www.eventbrite.nl/o/the-swap-club-82398488963",
      },
      {
        title: "Book Swap & Reading Night",
        aboutText:
          "Whether you’re a lifelong book lover or just looking for the perfect opportunity to start a new read, this event offers the ideal space!",
        startTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 18, 0),
        endTime: new Date(twoWeeks.getFullYear(), twoWeeks.getMonth(), twoWeeks.getDate(), 20, 0),
        location: "Zoku Amsterdam",
        imageUrl: "https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1170821445%2F2097159609773%2F1%2Foriginal.20251112-204546?crop=focalpoint&fit=crop&w=940&auto=format%2Ccompress&q=75&sharp=10&fp-x=0.479&fp-y=0.496&s=e2a904c3deddbad49b19e0a13f469262",
        mapsUrl: "https://maps.app.goo.gl/WJnsEvR4es64tocC8",
        registrationUrl: "https://www.eventbrite.nl/e/book-swap-reading-night-tickets-1968842740637?viewDetails=true",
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
  for (const c of allColors) {
    const exists = await prisma.color.findFirst({ where: { name: c.name } });
    if (!exists) {
      await prisma.color.create({ data: { name: c.name, colorCode: c.code } });
    }
  }
  log("Colors seeded.");
}

async function seedBrands(): Promise<void> {
  const tier0Brands = [
    "Chanel", "Dior", "Hermès", "Louis Vuitton", "Gucci", "Prada", "Valentino", "Saint Laurent",
    "Balenciaga", "Loewe", "Bottega Veneta", "Fendi", "Celine", "Givenchy",
    "Alexander McQueen", "Tom Ford", "Viktor & Rolf", "Oscar de la Renta",
    "Dolce & Gabbana", "Christian Louboutin", "Jacquemus",
    "Schiaparelli", "Elie Saab", "Zuhair Murad", "Maison Rabih Kayrouz",
    "Jean Paul Gaultier", "Azzedine Alaïa", "Armani Privé",
    "Giambattista Valli", "Ralph & Russo", "Maison Franck Sorbier",
    "Atelier Versace", "Giorgio Armani Privé", "Valentino Garavani",
    "Georges Hobeika", "Alexandre Vauthier", "Brioni", "Tony Ward",
    "Cartier", "Boucheron", "Van Cleef & Arpels", "Tiffany & Co.",
    "Valextra", "Moynat",
    "Arc'teryx", "Mammut", "Norrøna", "Peak Performance", "KJUS",
    "Houdini Sportswear", "Moncler Grenoble", "Canada Goose",
    "Black Diamond Equipment", "Salomon Advanced",
    "Haglöfs High Performance", "Rapha", "On Running High Performance",
    "Rossignol Premium", "Burton [AK]", "Ortovox",
    "Helly Hansen Pro", "Y-3 Sport", "The North Face Summit Series"
  ];

  const tier1Brands = [
    "Burberry", "Balmain", "Giorgio Armani", "Brunello Cucinelli",
    "Salvatore Ferragamo", "Max Mara", "Miu Miu", "Jil Sander",
    "Maison Margiela", "Dries Van Noten", "Stella McCartney",
    "RVDK Ronald van der Kemp", "Peet Dullaert",
    "Carolina Herrera", "Moschino", "Lanvin", "Emilio Pucci",
    "Alberta Ferretti", "Chloé", "Etro", "Marni", "Missoni",
    "The North Face", "Salomon", "Columbia Titanium", "Icebreaker",
    "Fjällräven", "Helly Hansen", "Jack Wolfskin", "Millet",
    "Osprey", "Dynafit", "Scarpa", "La Sportiva",
    "Merrell", "Lowa", "Berghaus", "Odlo",
    "Montane", "Deuter", "Vaude", "Lowe Alpine"
  ];

  const tier2Brands = [
    "Acne Studios", "Sandro", "Maje", "A.P.C.", "Ganni",
    "The Kooples", "Isabel Marant", "AllSaints", "Hugo Boss",
    "Paul Smith", "Ted Baker", "Karl Lagerfeld", "Diesel",
    "Zadig & Voltaire", "Vivienne Westwood",
    "Reformation", "Rag & Bone", "Theory", "Vince",
    "Akris Punto", "Baume", "Sandro Homme", "Mackage",
    "Reiss Men", "Whistles",
    "Scotch & Soda", "G-Star RAW", "Denham", "Mr Marvis",
    "OGER", "Fabienne Chapot", "Stieglitz", "Summum",
    "Love Stories", "Van Gils", "Floris van Bommel",
    "Patta", "Daily Paper", "Filling Pieces", "Olaf Hussein",
    "The New Originals", "Smib", "BALR.", "Applied Art Forms",
    "Nike ACG", "Adidas TERREX", "Puma SE Premium", "ASICS",
    "New Balance", "Saucony", "HOKA ONE ONE", "Reebok",
    "Under Armour", "Gymshark", "Lululemon", "Sweaty Betty",
    "Castore", "Superdry Sport", "2XU", "Altra",
    "Mizuno", "Brooks Running", "Karhu", "Odlo Performance", "Patagonia"
  ];

  const tier3Brands = [
    "COS", "& Other Stories", "Arket", "Massimo Dutti",
    "Reiss", "Sézane", "Club Monaco", "Ba&sh",
    "Filippa K", "Closed",
    "Tiger of Sweden", "Samsøe Samsøe", "Minimum",
    "Selected Femme", "Selected Homme", "Part Two",
    "Marimekko", "Deha", "Lili Sidonio", "COS Mens",
    "America Today", "Cast Iron", "Chasin'", "Garcia",
    "PME Legend", "Vanguard", "Claudia Sträter", "By-Bar",
    "NIKKIE", "King Louie", "State of Art", "Profuomo",
    "Vanilia", "Suitsupply",
    "Vintage Stores NL", "Episode", "Marbles Vintage",
    "Zipper", "Bij Ons Vintage",
    "Handmade Artisans NL",
    "MUD Jeans", "Kings of Indigo", "Kuyichi", "Unrecorded",
    "O My Bag", "Peterson Stoop", "Goat Organic Apparel",
    "Zazi Vintage", "Alchemist", "Armedangels", "Veja",
    "People Tree", "Arket Sustainable Line",
    "Picture Organic Clothing", "Tentree Active",
    "Girlfriend Collective", "Organic Basics Active",
    "ARKET Sports", "COS Active", "Decathlon Eco Design",
    "Röhnisch", "Björn Borg", "Kari Traa",
    "Odlo Sustainable Lines", "Fabletics", "TALA",
    "Rab", "Houdini", "Vaude Green Shape", "ARKET Mens",
    "Peak Performance Lower", "On Running", "Columbia Eco"
  ];

  const tier4Brands = [
    "Zara", "Pull&Bear", "Bershka", "Stradivarius", "Oysho",
    "H&M", "Monki", "Weekday", "New Look", "Mango",
    "C&A", "WE Fashion", "Shoeby", "Uniqlo", "Gap", "Forever 21",
    "Reserved", "Cropp", "Mohito", "Sinsay", "New Yorker",
    "Peacocks", "Terranova", "Takko Fashion", "Camaïeu",
    "Dorothy Perkins",
    "Adidas", "Nike", "Puma",
    "Decathlon Quechua", "Decathlon Domyos", "Decathlon Wedze", "Decathlon Kalenji",
    "Columbia Sportswear", "Regatta Great Outdoors",
    "Craghoppers", "Mountain Warehouse", "Trespass",
    "Slazenger", "Everlast", "Umbro", "Kappa",
    "Lotto", "Diadora", "Champion", "Joma"
  ];

  const tier5Brands = [
    "Primark", "Zeeman", "Wibra", "Scapino", "Bristol",
    "HEMA", "Lidl Fashion", "Aldi Fashion", "Pepco",
    "George at ASDA", "F&F Tesco", "Tu at Sainsbury's",
    "Shein", "Temu", "Wish", "AliExpress",
    "Primadonna Collection", "Decathlon", "Inextenso",
    "Lupilu", "Livergy", "Esmara", "Crane", "Tchibo", "KiK", "Pep&Co",
    "Active Touch", "Esmara Sport", "Livergy Active",
    "Quechua Cheap Lines", "Dunlop Sport Apparel", "Karrimor",
    "Everlast Budget", "Lonsdale", "USA Pro", "Primark Active",
    "F&F Active", "George Active", "Tu Active",
    "Aldi Performance Cycling", "KiK Sports Apparel", "Pepco Sports",
    "Intersport Private Label", "Sprandi", "Decathlon Basic Lines",
    "Sports Direct Budget"
  ];

  const allBrands = [
    ...tier0Brands.map(name => ({ name, tier: BrandTier.TIER_0 })),
    ...tier1Brands.map(name => ({ name, tier: BrandTier.TIER_1 })),
    ...tier2Brands.map(name => ({ name, tier: BrandTier.TIER_2 })),
    ...tier3Brands.map(name => ({ name, tier: BrandTier.TIER_3 })),
    ...tier4Brands.map(name => ({ name, tier: BrandTier.TIER_4 })),
    ...tier5Brands.map(name => ({ name, tier: BrandTier.TIER_5 })),
  ];

  for (const b of allBrands) {
    const exists = await prisma.brand.findFirst({ where: { name: b.name } });
    if (!exists) {
      await prisma.brand.create({
        data: {
          name: b.name,
          brandTier: b.tier,
        }
      });
    } else {
      await prisma.brand.update({
        where: { id: exists.id },
        data: { brandTier: b.tier }
      });
    }
  }
  log("Brands seeded.");
}

async function seedFAQ(): Promise<void> {
  const faqs = [
    {
      question: "What is The Swap Club?",
      answer: "The Swap Club is a community-driven platform where people swap items instead of buying new ones. You bring items, earn points, and use those points to swap for other items at events."
    },
    {
      question: "Is The Swap Club a store?",
      answer: "No. The Swap Club is not a store. Items are exchanged using points, not money."
    },
    {
      question: "Do I need the app to participate?",
      answer: "Yes. The app is required to register for events, check in, access your wallet pass, and manage your points and swaps."
    },
    {
      question: "How do I create an account?",
      answer: "You can create an account in the app using your email and basic details."
    },
    {
      question: "Can I have more than one account?",
      answer: "No. Each person can only have one account."
    },
    {
      question: "What is the wallet pass?",
      answer: "The wallet pass is your digital Swap Club pass inside the app. It identifies you at events and links you to your points and swap history."
    },
    {
      question: "How do I use the wallet pass at an event?",
      answer: "Show your wallet pass at check-in. Staff scan it to access your account, add points, and track your swaps."
    },
    {
      question: "What are points?",
      answer: "Points are a non-monetary value system used inside The Swap Club to swap items."
    },
    {
      question: "How do I earn points?",
      answer: "You earn points by bringing items in good condition to a Swap Club event."
    },
    {
      question: "When are points added?",
      answer: "Points are added on the spot at the event once your items are reviewed and accepted."
    },
    {
      question: "Do points expire?",
      answer: "No. Your points never expire."
    },
    {
      question: "Can I exchange points for money?",
      answer: "No. Points are not money and cannot be exchanged for cash."
    },
    {
      question: "Can I give my points to someone else?",
      answer: "Points are linked to your personal account and cannot be freely transferred. If you want to give points to someone else, you can contact info@theswapclub.nl, and we’ll review the request on a case-by-case basis."
    },
    {
      question: "Can my points be adjusted or removed?",
      answer: "Yes. Points may be adjusted in case of grading errors, system issues, or misuse."
    },
    {
      question: "How are points calculated?",
      answer: "Each item starts with a base point value based on its category. Points are then adjusted based on condition, brand tier, material or build quality, and defects."
    },
    {
      question: "What factors affect how many points I get?",
      answer: "Category, condition, quality, brand tier, material or build quality, and defects."
    },
    {
      question: "What is the most important factor in point calculation?",
      answer: "Category, condition, and overall quality."
    },
    {
      question: "Do different categories have different base points?",
      answer: "Yes. Each category and subcategory has its own base point value."
    },
    {
      question: "How does condition affect points?",
      answer: "New with tags earns the most points, like new earns slightly fewer, gently worn earns standard points, visibly used earns fewer points. Items with major defects are rejected."
    },
    {
      question: "How do brands affect points?",
      answer: "Brands are grouped into tiers based on quality and durability. Higher-quality brands receive higher multipliers, while ultra-low fast-fashion brands receive lower multipliers."
    },
    {
      question: "Why do some fast-fashion brands get fewer points?",
      answer: "They generally have lower durability and reuse demand, so they receive reduced multipliers to keep swaps fair."
    },
    {
      question: "Do materials affect points?",
      answer: "Yes. Natural or high-quality fabrics earn more points than low-end synthetics. Leather materials earn more than synthetic materials."
    },
    {
      question: "Do defects affect points?",
      answer: "Yes. Minor defects reduce points. Major defects result in rejection."
    },
    {
      question: "Are there items that are automatically rejected?",
      answer: "Yes. Items are rejected if they have major defects, are hygiene items not new, are worn shoes, worn jewellery, or are visibly used with defects."
    },
    {
      question: "What kind of items are accepted?",
      answer: "Clean, usable items in good condition such as clothing, accessories, toys, books, games, kids’ items, and small household goods."
    },
    {
      question: "What items are NOT accepted?",
      answer: "Dirty or damaged items, worn swimwear, worn shoes, underwear, intimate items, unsafe items, and large furniture."
    },
    {
      question: "Will my items always be accepted?",
      answer: "No. Items are reviewed on-site by trained staff and may be declined if they don’t meet quality standards."
    },
    {
      question: "Who decides how many points an item is worth?",
      answer: "Items are graded by trained staff using The Swap Club’s standardized system."
    },
    {
      question: "Are kids’ items graded differently?",
      answer: "Yes. Kids’ items use a dedicated grading system based on category, type, condition, brand tier, and defects."
    },
    {
      question: "How are household items graded?",
      answer: "Household items are graded based on category and overall quality."
    },
    {
      question: "How are books and games graded?",
      answer: "Books are graded by condition. Board games are graded by size and condition."
    },
    {
      question: "Is there a maximum number of points an item can get?",
      answer: "Yes. Items have a point cap to keep the system balanced."
    },
    {
      question: "Is there a minimum number of points an item can get?",
      answer: "Yes. Accepted items receive at least a minimum number of points unless rejected."
    },
    {
      question: "Can the point system change over time?",
      answer: "Yes. The system may be updated to improve fairness. Existing points in your wallet are not affected."
    },
    {
      question: "Can I see how many points my item will get before bringing it?",
      answer: "You can see general guidelines, but exact points are calculated at the event."
    },
    {
      question: "How do swap events work?",
      answer: "You bring items, earn points, and use those points to swap for other items during the event."
    },
    {
      question: "Do I need to register for an event?",
      answer: "Yes. Event registration and entry are managed through the app."
    },
    {
      question: "Is there an entry fee?",
      answer: "Yes. Some events require a paid entry, shown in the app."
    },
    {
      question: "Can I use points to enter an event?",
      answer: "No. Event entry is paid separately. Points are only used for swapping items."
    },
    {
      question: "Can I cancel my event registration?",
      answer: "Yes. You can cancel your registration up to 5 business days before the event. After that, cancellations may not be refunded."
    },
    {
      question: "What if I can’t attend anymore?",
      answer: "If you cancel within the allowed timeframe, your booking will be handled according to the event’s cancellation policy shown in the app."
    },
    {
      question: "Can I get my items back after I bring them?",
      answer: "If your items have not yet been swapped, you can contact us at info@theswapclub.nl, and we’ll do our best to help. Once an item has been swapped, it cannot be returned."
    },
    {
      question: "Can I decide later to take my items back?",
      answer: "Items are considered part of the swap inventory once accepted. Requests to retrieve items must be made as soon as possible and are not guaranteed."
    },
    {
      question: "Can I see items before the event?",
      answer: "Yes. You can browse the online catalogue in the app."
    },
    {
      question: "Are items in the catalogue guaranteed to be there?",
      answer: "No. Items may already be swapped before or during the event."
    },
    {
      question: "Can I reserve items?",
      answer: "No. Items cannot be reserved. Swaps are first come, first served."
    },
    {
      question: "Can I like items in the catalogue?",
      answer: "Yes. You can like items to keep track of what you’re interested in, but this does not reserve them."
    },
    {
      question: "What happens to items that aren’t swapped?",
      answer: "Items are reused at future events, donated, or recycled responsibly."
    },
    {
      question: "What if there is a mistake with my points?",
      answer: "Contact us via the app or at info@theswapclub.nl, and we’ll review it."
    },
    {
      question: "What if I lose an item at an event?",
      answer: "Contact event staff immediately. We’ll do our best to help, but recovery isn’t guaranteed."
    },
    {
      question: "Is my data safe?",
      answer: "Yes. We process data according to GDPR regulations."
    },
    {
      question: "Who can I contact for help or questions?",
      answer: "You can reach us at info@theswapclub.nl or through the support section in the app."
    }
  ];

  for (const faq of faqs) {
    const existing = await prisma.fAQ.findFirst({ where: { question: faq.question } });
    if (!existing) {
      await prisma.fAQ.create({ data: faq });
    }
  }
  log("FAQs seeded.");
}
