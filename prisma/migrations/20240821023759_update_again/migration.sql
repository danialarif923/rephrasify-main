/*
  Warnings:

  - You are about to drop the column `Password` on the `Admins` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `Visitor` table. All the data in the column will be lost.
  - You are about to drop the column `region` on the `Visitor` table. All the data in the column will be lost.
  - Added the required column `password` to the `Admins` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Admins" DROP COLUMN "Password",
ADD COLUMN     "password" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Visitor" DROP COLUMN "city",
DROP COLUMN "region";

-- CreateTable
CREATE TABLE "ToolAnalytics" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "total_requests" INTEGER NOT NULL,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ToolAnalytics_pkey" PRIMARY KEY ("id")
);
