/*
  Warnings:

  - You are about to drop the column `priceCents` on the `Cart` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Cart" DROP COLUMN "priceCents";

-- AlterTable
ALTER TABLE "public"."CartItem" ADD COLUMN     "pricePerUnit" INTEGER NOT NULL DEFAULT 0;
