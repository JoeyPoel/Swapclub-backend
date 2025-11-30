/*
  Warnings:

  - You are about to drop the column `tokens` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `userName` on the `Customer` table. All the data in the column will be lost.
  - Added the required column `customerName` to the `Customer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `brand` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `size` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PointActivityType" AS ENUM ('CONTRIBUTION', 'CLAIM', 'BONUS');

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "tokens",
DROP COLUMN "userName",
ADD COLUMN     "customerName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "brand" TEXT NOT NULL,
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "size" TEXT NOT NULL;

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

-- AddForeignKey
ALTER TABLE "PointActivity" ADD CONSTRAINT "PointActivity_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE RESTRICT ON UPDATE CASCADE;
