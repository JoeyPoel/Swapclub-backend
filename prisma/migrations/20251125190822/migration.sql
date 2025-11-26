/*
  Warnings:

  - You are about to drop the `swap` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `name` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "swap" DROP CONSTRAINT "swap_productLicensePlate_fkey";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "pictures" TEXT[];

-- DropTable
DROP TABLE "swap";

-- CreateTable
CREATE TABLE "Swap" (
    "swapId" INTEGER NOT NULL,
    "productLicensePlate" TEXT NOT NULL,

    CONSTRAINT "Swap_pkey" PRIMARY KEY ("swapId")
);

-- AddForeignKey
ALTER TABLE "Swap" ADD CONSTRAINT "Swap_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;
