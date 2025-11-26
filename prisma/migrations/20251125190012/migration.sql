-- CreateEnum
CREATE TYPE "ProductState" AS ENUM ('UNGRADED', 'GRADED', 'SWAPPED', 'INSTORAGE', 'LISTEDFORSALE');

-- CreateTable
CREATE TABLE "Product" (
    "licensePlate" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "gradeDate" TIMESTAMP(3) NOT NULL,
    "gradedBy" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "state" "ProductState" NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("licensePlate")
);

-- CreateTable
CREATE TABLE "swap" (
    "swapId" INTEGER NOT NULL,
    "productLicensePlate" TEXT NOT NULL,

    CONSTRAINT "swap_pkey" PRIMARY KEY ("swapId")
);

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_gradedBy_fkey" FOREIGN KEY ("gradedBy") REFERENCES "User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "swap" ADD CONSTRAINT "swap_productLicensePlate_fkey" FOREIGN KEY ("productLicensePlate") REFERENCES "Product"("licensePlate") ON DELETE RESTRICT ON UPDATE CASCADE;
