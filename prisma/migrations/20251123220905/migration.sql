/*
  Warnings:

  - You are about to drop the column `wallet` on the `Customer` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[walletNumber]` on the table `Customer` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `walletNumber` to the `Customer` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Customer_wallet_key";

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "wallet",
ADD COLUMN     "walletNumber" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Wallet" (
    "walletNumber" TEXT NOT NULL,
    "points" INTEGER NOT NULL,

    CONSTRAINT "Wallet_pkey" PRIMARY KEY ("walletNumber")
);

-- CreateIndex
CREATE UNIQUE INDEX "Customer_walletNumber_key" ON "Customer"("walletNumber");

-- AddForeignKey
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE CASCADE ON UPDATE CASCADE;
