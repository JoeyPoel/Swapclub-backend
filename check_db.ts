
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const colorCount = await prisma.color.count();
    const walletCount = await prisma.wallet.count();
    const brandCount = await prisma.brand.count();
    const subCategoryCount = await prisma.subCategory.count();
    const productCount = await prisma.product.count();

    console.log("Colors:", colorCount);
    console.log("Wallets:", walletCount);
    console.log("Brands:", brandCount);
    console.log("SubCategories:", subCategoryCount);
    console.log("Products:", productCount);

    if (colorCount > 0) {
        const firstColor = await prisma.color.findFirst();
        console.log("First Color:", firstColor);
    } else {
        console.log("Attempting to create a test color...");
        try {
            const newColor = await prisma.color.create({
                data: { name: "TestRed", colorCode: "#FF0000" }
            });
            console.log("Created color:", newColor);
        } catch (e) {
            console.error("Failed to create color:", e);
        }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
