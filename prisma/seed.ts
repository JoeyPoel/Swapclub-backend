// prisma/seed.ts
import { PrismaClient, PointActivityType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
/**
 * function used for creating a single admin account to test with
 * @author Joris Mioulet
 * @returns 
 */
async function main() {
    await seedUser();
    await seedWallet();
    await seedCustomer();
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

async function seedWallet(): Promise<void> {
    const walletNumber = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
    const points = 10;
    let existingWallet = await prisma.customer.findUnique({ where: {walletNumber}});
    if(existingWallet)
    {
        console.log("Wallet already exists, skipping seed");
    }
    else
    {
        const wallet = await prisma.wallet.create(
            {
                data: {
                    walletNumber: walletNumber,
                    points: points,
                }
            }
        );

        console.log("Wallet created");
        console.log({WalletNumber: walletNumber, Points: points});
    }
}

async function seedCustomer(): Promise<void> {
    const email = "JohnDoe@email.com"
    const customerPassword = "John@Doe1"
    const customerWallet = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";

    const existingCustomer = await prisma.customer.findUnique({where: { email }});
    if (existingCustomer) {
        console.log("Customer already exists, skipping seed");
    }
    else
    {
        const customerPasswordHash = await bcrypt.hash(customerPassword, 10);
        const user = await prisma.customer.create({
            data: {
                email: email,
                userName: "JohnDoe",
                passwordHash: customerPasswordHash,
                walletNumber: customerWallet,
                tokens: 100
            }
        });

        console.log('Customer created');
        console.log({email: email, password: customerPassword, wallet: customerWallet });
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

