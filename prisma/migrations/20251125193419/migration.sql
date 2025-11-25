/*
  Warnings:

  - Added the required column `buyerId` to the `Swap` table without a default value. This is not possible if the table is not empty.
  - Added the required column `swapTime` to the `Swap` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Swap" ADD COLUMN     "buyerId" TEXT NOT NULL,
ADD COLUMN     "swapTime" TIMESTAMP(3) NOT NULL;

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Customer"("customerId") ON DELETE RESTRICT ON UPDATE CASCADE;
