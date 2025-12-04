/*
  Warnings:

  - You are about to drop the column `address` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `brandTier` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `broughtBy` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `buildQuality` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `color` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `condition` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `defectLevel` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `fabricTier` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `grade` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `gradedOn` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `points` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `productState` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `Like` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Like" DROP CONSTRAINT "Like_productLicensePlate_fkey";

-- DropForeignKey
ALTER TABLE "Like" DROP CONSTRAINT "Like_userId_fkey";

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "address",
DROP COLUMN "brandTier",
DROP COLUMN "broughtBy",
DROP COLUMN "buildQuality",
DROP COLUMN "category",
DROP COLUMN "color",
DROP COLUMN "condition",
DROP COLUMN "defectLevel",
DROP COLUMN "fabricTier",
DROP COLUMN "grade",
DROP COLUMN "gradedOn",
DROP COLUMN "points",
DROP COLUMN "productState",
DROP COLUMN "status";

-- DropTable
DROP TABLE "Like";

-- DropEnum
DROP TYPE "BrandTier";

-- DropEnum
DROP TYPE "BuildQuality";

-- DropEnum
DROP TYPE "Condition";

-- DropEnum
DROP TYPE "DefectLevel";

-- DropEnum
DROP TYPE "FabricTier";

-- DropEnum
DROP TYPE "Status";
