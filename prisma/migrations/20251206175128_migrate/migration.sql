-- CreateEnum
CREATE TYPE "PointActivityType" AS ENUM ('CONTRIBUTION', 'CLAIM', 'BONUS');

-- CreateEnum
CREATE TYPE "Category" AS ENUM ('CLOTHING', 'SHOES', 'ACCESSORIES', 'BOOKS_AND_GAMES', 'COSMETICS', 'HOUSE_ITEMS', 'KIDS');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'UNISEX');

-- CreateEnum
CREATE TYPE "Size" AS ENUM ('XS', 'S', 'M', 'L', 'XL', 'XXL');

-- CreateEnum
CREATE TYPE "Condition" AS ENUM ('LIKE_NEW', 'NEW', 'WORN', 'USED');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('IN_STOCK', 'SOLD');

-- CreateEnum
CREATE TYPE "DefectLevel" AS ENUM ('NONE', 'MINOR', 'MAJOR');

-- CreateEnum
CREATE TYPE "FabricTier" AS ENUM ('TIER_1', 'TIER_2', 'TIER_3', 'TIER_4');

-- CreateEnum
CREATE TYPE "BrandTier" AS ENUM ('TIER_0', 'TIER_1', 'TIER_2', 'TIER_3', 'TIER_4', 'TIER_5');

-- CreateEnum
CREATE TYPE "ProductState" AS ENUM ('UNGRADED', 'GRADED', 'SWAPPED', 'INSTORAGE', 'LISTEDFORSALE');

-- CreateTable
CREATE TABLE "User" (
                        "userId" TEXT NOT NULL,
                        "userName" TEXT NOT NULL,
                        "email" TEXT NOT NULL,
                        "passwordHash" TEXT NOT NULL,
                        "permissionLevel" INTEGER NOT NULL,

                        CONSTRAINT "User_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "Customer" (
                            "customerId" TEXT NOT NULL,
                            "customerName" TEXT NOT NULL,
                            "userName" TEXT NOT NULL,
                            "passwordHash" TEXT NOT NULL,
                            "email" TEXT NOT NULL,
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
                           "description" TEXT,
                           "brand" TEXT,
                           "gender" TEXT NOT NULL,
                           "size" TEXT NOT NULL,
                           "category" TEXT NOT NULL,
                           "color" TEXT,
                           "pictures" TEXT[],
                           "price" INTEGER NOT NULL,
                           "status" "Status" NOT NULL,
                           "address" TEXT NOT NULL,
                           "walletNumber" TEXT NOT NULL,
                           "gradedBy" TEXT,

                           CONSTRAINT "Product_pkey" PRIMARY KEY ("licensePlate")
);

-- CreateTable
CREATE TABLE "Grade" (
                         "gradeId" TEXT NOT NULL,
                         "productLicensePlate" TEXT NOT NULL,
                         "gradedByUserId" TEXT NOT NULL,
                         "gradeDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                         "condition" "Condition" NOT NULL,
                         "defectLevel" "DefectLevel" NOT NULL,
                         "fabricTier" "FabricTier" NOT NULL,
                         "brandTier" "BrandTier" NOT NULL,
                         "productState" "ProductState" NOT NULL,
                         "basePoints" INTEGER NOT NULL,
                         "totalMultiplier" DOUBLE PRECISION NOT NULL,
                         "finalScore" DOUBLE PRECISION NOT NULL,
                         "formula" TEXT NOT NULL,
                         "answers" JSONB NOT NULL,
                         "selections" JSONB NOT NULL,
                         "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                         "walletWalletNumber" TEXT,

                         CONSTRAINT "Grade_pkey" PRIMARY KEY ("gradeId")
);

-- CreateTable
CREATE TABLE "Swap" (
                        "swapId" SERIAL NOT NULL,
                        "productLicensePlate" TEXT NOT NULL,
                        "buyerId" TEXT NOT NULL,
                        "swapTime" TIMESTAMP(3) NOT NULL,

                        CONSTRAINT "Swap_pkey" PRIMARY KEY ("swapId")
);

-- CreateTable
CREATE TABLE "Like" (
                        "userId" TEXT NOT NULL,
                        "productLicensePlate" TEXT NOT NULL,
                        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

                        CONSTRAINT "Like_pkey" PRIMARY KEY ("userId","productLicensePlate")
);

-- CreateTable
CREATE TABLE "Event" (
                         "id" TEXT NOT NULL,
                         "title" TEXT NOT NULL,
                         "description" TEXT,
                         "startTime" TIMESTAMP(3) NOT NULL,
                         "endTime" TIMESTAMP(3) NOT NULL,
                         "location" TEXT NOT NULL,
                         "imageUrl" TEXT NOT NULL,

                         CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_email_key" ON "Customer"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_walletNumber_key" ON "Customer"("walletNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Grade_productLicensePlate_key" ON "Grade"("productLicensePlate");

-- AddForeignKey
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PointActivity" ADD CONSTRAINT "PointActivity_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_gradedBy_fkey" FOREIGN KEY ("gradedBy") REFERENCES "User"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grade" ADD CONSTRAINT "Grade_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grade" ADD CONSTRAINT "Grade_gradedByUserId_fkey" FOREIGN KEY ("gradedByUserId") REFERENCES "User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grade" ADD CONSTRAINT "Grade_walletWalletNumber_fkey" FOREIGN KEY ("walletWalletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Customer"("customerId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;
