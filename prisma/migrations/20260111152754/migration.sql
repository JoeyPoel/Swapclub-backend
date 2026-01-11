/*
  Warnings:

  - You are about to drop the column `walletNumber` on the `EventActivity` table. All the data in the column will be lost.
  - Added the required column `customerId` to the `EventActivity` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "EventActivity" DROP CONSTRAINT "EventActivity_walletNumber_fkey";

-- AlterTable
ALTER TABLE "EventActivity" DROP COLUMN "walletNumber",
ADD COLUMN     "customerId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "EventActivity" ADD CONSTRAINT "EventActivity_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("customerId") ON DELETE RESTRICT ON UPDATE CASCADE;
