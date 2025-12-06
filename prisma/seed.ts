// prisma/seed.ts
import { PointActivityType, ProductState } from "@prisma/client";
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
    await seedProduct();
    await seedSwap();
    await seedPointActivities();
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
    else
    {
        const passwordHash = await bcrypt.hash(password, 10);
        const admin = await prisma.user.create({
            data: {
                userId: "1",
                email,
                userName: "Swapclub Admin",
                passwordHash,
                permissionLevel: 1
            },
        });
        console.log("Admin user created:");
        console.log({ email: admin.email });
    }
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
    const phoneNumber = [1234567890, 1231231231, 1122334455, 1357924680, 1213141516];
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
                customerId: (i+1).toString(),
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
    const productCode = "pr01"
    const productName = "Test Product"
    const existingProduct = await prisma.product.findUnique({where: { licensePlate: productCode }});

    if(existingProduct)
    {
        console.log("Product already exists, skipping seed");
    }
    else
    {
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
                brand: "Test Brand",
                gender: "Male",
                size: "M",
            }
        });

        console.log("Product created");
        console.log({licensePlate: product.licensePlate, name: product.name });
    }
}

async function seedSwap(): Promise<void> {
    const productCode = "pr01"
    const existingSwap = await prisma.swap.findFirst({where: { productLicensePlate: productCode }});

    if(existingSwap)
    {
        console.log("Swap already exists, skipping seed");
    }
    else
    {
        const swap = await prisma.swap.create({
            data: {
                productLicensePlate: productCode,
                buyerId: "1",
                swapTime: new Date(),
            }
        });
        console.log("Swap created");
        console.log({swapId: swap.swapId, productLicensePlate: swap.productLicensePlate });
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

