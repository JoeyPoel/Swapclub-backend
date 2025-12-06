-- CreateEnum
CREATE TYPE "PointActivityType" AS ENUM ('CONTRIBUTION', 'CLAIM', 'BONUS');

-- CreateEnum
CREATE TYPE "ProductState" AS ENUM ('UNGRADED', 'GRADED', 'SWAPPED', 'INSTORAGE', 'LISTEDFORSALE');

-- CreateTable
CREATE TABLE "User" (
    "userId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "salt" TEXT NOT NULL,
    "permissionLevel" INTEGER NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "Customer" (
    "customerId" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "salt" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phoneNumber" INTEGER NOT NULL,
    "dateCreated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "walletNumber" TEXT NOT NULL,

    CONSTRAINT "Customer_pkey" PRIMARY KEY ("customerId")
);

-- CreateTable
CREATE TABLE "Wallet" (
    "walletNumber" TEXT NOT NULL,
    "points" INTEGER NOT NULL,

    CONSTRAINT "Wallet_pkey" PRIMARY KEY ("walletNumber")
);

-- CreateTable
CREATE TABLE "PointActivity" (
    "id" TEXT NOT NULL,
    "walletNumber" TEXT NOT NULL,
    "points" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "type" "PointActivityType" NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PointActivity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Product" (
    "licensePlate" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "size" TEXT NOT NULL,
    "gradeDate" TIMESTAMP(3) NOT NULL,
    "gradedBy" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "state" "ProductState" NOT NULL,
    "pictures" TEXT[],

    CONSTRAINT "Product_pkey" PRIMARY KEY ("licensePlate")
);

-- CreateTable
CREATE TABLE "Swap" (
    "swapId" SERIAL NOT NULL,
    "productLicensePlate" TEXT NOT NULL,
    "buyerId" TEXT NOT NULL,
    "swapTime" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Swap_pkey" PRIMARY KEY ("swapId")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_email_key" ON "Customer"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_phoneNumber_key" ON "Customer"("phoneNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_walletNumber_key" ON "Customer"("walletNumber");

-- AddForeignKey
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PointActivity" ADD CONSTRAINT "PointActivity_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_gradedBy_fkey" FOREIGN KEY ("gradedBy") REFERENCES "User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Customer"("customerId") ON DELETE RESTRICT ON UPDATE CASCADE;
