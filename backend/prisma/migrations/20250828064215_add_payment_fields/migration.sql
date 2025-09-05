-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "paidAmountCents" INTEGER,
ADD COLUMN     "paidAt" TIMESTAMP(3);
