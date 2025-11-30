-- AlterTable
CREATE SEQUENCE swap_swapid_seq;
ALTER TABLE "Swap" ALTER COLUMN "swapId" SET DEFAULT nextval('swap_swapid_seq');
ALTER SEQUENCE swap_swapid_seq OWNED BY "Swap"."swapId";
