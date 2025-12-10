import { PrismaClient, Category, Gender } from '@prisma/client';
import { ProductRepository } from './src/repositories/product.repository';

const prisma = new PrismaClient();
const repo = new ProductRepository();

async function main() {
    console.log("Starting Product Search Verification...");

    // Setup: Create test products
    // Clean up potentially existing test products first (by licensePlate prefix)
    const testPlatePrefix = "test-search-";

    // We need real wallets/users for relations, let's try to reuse existing ones or mock if possible.
    // Based on verify_seed.ts, we can assume user "1" exists.
    // We need a wallet. schema.prisma says Wallet has walletNumber.
    // We'll search for an existing wallet or create one.

    let wallet = await prisma.wallet.findFirst();
    if (!wallet) {
        // Create a dummy wallet if none exists
        wallet = await prisma.wallet.create({
            data: {
                points: 1000
            }
        });
    }

    // Helper to create product
    const createProduct = async (suffix: string, name: string, brand: string, color: string, price: number) => {
        const plate = `${testPlatePrefix}${suffix}`;
        // upsert to ensure IT exists
        return await prisma.product.upsert({
            where: { licensePlate: plate },
            update: {
                name, brand, color, price
            },
            create: {
                licensePlate: plate,
                name,
                brand,
                gender: "UNISEX",
                size: "M",
                category: "CLOTHING",
                color,
                price,
                description: "Test product",
                status: "IN_STOCK",
                address: "Test Address",
                walletNumber: wallet!.walletNumber,
                pictures: []
            }
        });
    };

    const p1 = await createProduct("1", "Cool T-Shirt", "Nike", "Red", 100);
    const p2 = await createProduct("2", "Running Shoes", "Adidas", "Blue", 200);
    const p3 = await createProduct("3", "Fancy Hat", "Gucci", "red", 300); // lower case color in DB
    const p4 = await createProduct("4", "Sports Bag", "Nike", "Black", 150);

    console.log("Test products created/updated.");

    // TEST 1: Color Case Insensitivity
    console.log("\n--- TEST 1: Color Case Insensitivity ---");
    const redProducts = await repo.getAllProducts(undefined, undefined, undefined, undefined, "RED"); // User inputs uppercase
    console.log(`Searching for color 'RED'. Found: ${redProducts.length}`);
    const foundRedIds = redProducts.map(p => p.licensePlate);
    if (foundRedIds.includes(p1.licensePlate) && foundRedIds.includes(p3.licensePlate) && !foundRedIds.includes(p2.licensePlate)) {
        console.log("PASS: Found both 'Red' and 'red' products.");
    } else {
        console.log(`FAIL: Expected ${p1.licensePlate} and ${p3.licensePlate}. Got: ${foundRedIds.join(', ')}`);
    }

    // TEST 2: Points Range
    console.log("\n--- TEST 2: Points Range ---");
    // Min 150 (inclusive)
    const min150 = await repo.getAllProducts(undefined, undefined, undefined, undefined, undefined, 150);
    console.log(`Searching for pointsMin 150. Found: ${min150.length}`);
    if (min150.every(p => p.price >= 150)) {
        console.log("PASS: All products >= 150.");
    } else {
        console.log("FAIL: Found products with price < 150.");
    }

    // Max 150 (inclusive)
    const max150 = await repo.getAllProducts(undefined, undefined, undefined, undefined, undefined, undefined, 150);
    console.log(`Searching for pointsMax 150. Found: ${max150.length}`);
    if (max150.every(p => p.price <= 150)) {
        console.log("PASS: All products <= 150.");
    } else {
        console.log("FAIL: Found products with price > 150.");
    }

    // Range 120 - 250
    const range120_250 = await repo.getAllProducts(undefined, undefined, undefined, undefined, undefined, 120, 250);
    console.log(`Searching for points 120-250. Found: ${range120_250.length}`);
    const validRange = range120_250.every(p => p.price >= 120 && p.price <= 250);
    if (validRange && range120_250.length > 0) {
        console.log("PASS: logic for range seems correct.");
    } else {
        console.log("FAIL: Range check failed or no products found.");
    }

    // TEST 3: Keyword Fuzzy Search
    console.log("\n--- TEST 3: Keyword Search ---");
    // "Shoe" -> Should find "Running Shoes"
    const keywordShoe = await repo.getAllProducts(undefined, undefined, undefined, undefined, undefined, undefined, undefined, "Shoe");
    console.log(`Searching for keyword 'Shoe'. Found: ${keywordShoe.length}`);
    if (keywordShoe.find(p => p.licensePlate === p2.licensePlate)) {
        console.log("PASS: Found 'Running Shoes' with keyword 'Shoe'.");
    } else {
        console.log("FAIL: Did not find 'Running Shoes'.");
    }

    // "nike" -> Should find Nike products (Brand search)
    const keywordNike = await repo.getAllProducts(undefined, undefined, undefined, undefined, undefined, undefined, undefined, "nike");
    console.log(`Searching for keyword 'nike' (brand). Found: ${keywordNike.length}`);
    const nikeIds = keywordNike.map(p => p.licensePlate);
    if (nikeIds.includes(p1.licensePlate) && nikeIds.includes(p4.licensePlate)) {
        console.log("PASS: Found Nike products.");
    } else {
        console.log("FAIL: Nike products missing.");
    }

    console.log("\nVerification finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        // Cleanup? 
        // For now, leaving them might be useful for manual inspection if needed, 
        // but typically you'd delete them.
        await prisma.$disconnect();
    });
