-- CreateTable
CREATE TABLE "EventActivity" (
    "id" TEXT NOT NULL,
    "walletNumber" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,

    CONSTRAINT "EventActivity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ContributedProducts" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ContributedProducts_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ClaimedProducts" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClaimedProducts_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ContributedProducts_B_index" ON "_ContributedProducts"("B");

-- CreateIndex
CREATE INDEX "_ClaimedProducts_B_index" ON "_ClaimedProducts"("B");

-- AddForeignKey
ALTER TABLE "EventActivity" ADD CONSTRAINT "EventActivity_walletNumber_fkey" FOREIGN KEY ("walletNumber") REFERENCES "Wallet"("walletNumber") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventActivity" ADD CONSTRAINT "EventActivity_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContributedProducts" ADD CONSTRAINT "_ContributedProducts_A_fkey" FOREIGN KEY ("A") REFERENCES "EventActivity"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContributedProducts" ADD CONSTRAINT "_ContributedProducts_B_fkey" FOREIGN KEY ("B") REFERENCES "Product"("licensePlate") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClaimedProducts" ADD CONSTRAINT "_ClaimedProducts_A_fkey" FOREIGN KEY ("A") REFERENCES "EventActivity"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClaimedProducts" ADD CONSTRAINT "_ClaimedProducts_B_fkey" FOREIGN KEY ("B") REFERENCES "Product"("licensePlate") ON DELETE CASCADE ON UPDATE CASCADE;
