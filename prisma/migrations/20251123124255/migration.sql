/*
  Warnings:

  - A unique constraint covering the columns `[wallet]` on the table `Customer` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Customer_wallet_key" ON "Customer"("wallet");
