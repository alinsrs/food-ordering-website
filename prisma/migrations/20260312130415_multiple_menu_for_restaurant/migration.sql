/*
  Warnings:

  - Added the required column `name` to the `Menu` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Menu_restaurantId_key";

-- AlterTable
ALTER TABLE "Menu" ADD COLUMN     "name" TEXT NOT NULL;
