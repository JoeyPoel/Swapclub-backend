import { PrismaClient, Condition, DefectLevel, FabricTier, BrandTier, ProductState } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("Starting missing grades fix...");

    // Find all products that don't have a grade
    const productsWithoutGrade = await prisma.product.findMany({
        where: {
            grade: null,
        },
        include: {
            grade: true,
        },
    });

    console.log(`Found ${productsWithoutGrade.length} products without a grade.`);

    if (productsWithoutGrade.length === 0) {
        console.log("No products to fix.");
        return;
    }

    // We need a user ID for the 'gradedBy' field. 
    // We'll try to find an admin user or the first available user.
    let defaultGrader = await prisma.user.findFirst({
        where: { permissionLevel: 1 }
    });

    if (!defaultGrader) {
        defaultGrader = await prisma.user.findFirst();
        if (!defaultGrader) {
            console.error("No user found to assign as grader. Please seed users first.");
            return;
        }
    }

    console.log(`Using grader: ${defaultGrader.userName} (${defaultGrader.userId})`);

    let successCount = 0;
    let errorCount = 0;

    for (const product of productsWithoutGrade) {
        try {
            console.log(`Creating default grade for product: ${product.name} (${product.licensePlate})`);

            await prisma.grade.create({
                data: {
                    productLicensePlate: product.licensePlate,
                    gradedByUserId: defaultGrader.userId,
                    condition: Condition.USED,
                    defectLevel: DefectLevel.NONE,
                    fabricTier: FabricTier.TIER_1,
                    brandTier: BrandTier.TIER_1,
                    productState: ProductState.GRADED,
                    basePoints: 0,
                    totalMultiplier: 1.0,
                    finalScore: 0,
                    formula: "Auto-generated default",
                    answers: {},
                    selections: [],
                },
            });

            // Also update the gradedBy field on the product itself if it's missing
            if (!product.gradedBy) {
                await prisma.product.update({
                    where: { licensePlate: product.licensePlate },
                    data: { gradedBy: defaultGrader.userId }
                });
            }

            successCount++;
        } catch (error) {
            console.error(`Failed to create grade for product ${product.licensePlate}:`, error);
            errorCount++;
        }
    }

    console.log(`Finished processing.`);
    console.log(`Successfully fixed: ${successCount}`);
    console.log(`Errors: ${errorCount}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
