/*
  Warnings:

  - Added the required column `userName` to the `Customer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `address` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `brandTier` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `broughtBy` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `buildQuality` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `color` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `condition` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `defectLevel` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fabricTier` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `grade` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gradedOn` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `points` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productState` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Condition" AS ENUM ('LIKE_NEW', 'NEW', 'USED');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('IN_STOCK', 'SOLD');

-- CreateEnum
CREATE TYPE "DefectLevel" AS ENUM ('NONE', 'MINOR', 'MAJOR');

-- CreateEnum
CREATE TYPE "BuildQuality" AS ENUM ('EXCELLENT', 'GOOD', 'FAIR');

-- CreateEnum
CREATE TYPE "FabricTier" AS ENUM ('TIER_1', 'TIER_2', 'TIER_3');

-- CreateEnum
CREATE TYPE "BrandTier" AS ENUM ('A', 'B', 'C');

-- AlterTable
ALTER TABLE "Customer" ADD COLUMN     "userName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "brandTier" "BrandTier" NOT NULL,
ADD COLUMN     "broughtBy" TEXT NOT NULL,
ADD COLUMN     "buildQuality" "BuildQuality" NOT NULL,
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "color" TEXT NOT NULL,
ADD COLUMN     "condition" "Condition" NOT NULL,
ADD COLUMN     "defectLevel" "DefectLevel" NOT NULL,
ADD COLUMN     "fabricTier" "FabricTier" NOT NULL,
ADD COLUMN     "grade" TEXT NOT NULL,
ADD COLUMN     "gradedOn" TEXT NOT NULL,
ADD COLUMN     "points" INTEGER NOT NULL,
ADD COLUMN     "productState" "ProductState" NOT NULL,
ADD COLUMN     "status" "Status" NOT NULL;
