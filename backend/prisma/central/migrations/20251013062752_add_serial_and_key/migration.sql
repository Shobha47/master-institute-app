/*
  Warnings:

  - You are about to drop the column `customDomain` on the `Tenant` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[serialNo]` on the table `Tenant` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uniqueKey]` on the table `Tenant` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `serialNo` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `uniqueKey` to the `Tenant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Tenant" DROP COLUMN "customDomain",
ADD COLUMN     "serialNo" TEXT NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'unused',
ADD COLUMN     "uniqueKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Tenant_serialNo_key" ON "public"."Tenant"("serialNo");

-- CreateIndex
CREATE UNIQUE INDEX "Tenant_uniqueKey_key" ON "public"."Tenant"("uniqueKey");
