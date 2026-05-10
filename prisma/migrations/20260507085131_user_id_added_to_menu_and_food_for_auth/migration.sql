-- AlterTable
ALTER TABLE "Food" ADD COLUMN     "userId" TEXT NOT NULL DEFAULT 'temp-user-id';

-- AlterTable
ALTER TABLE "Menu" ADD COLUMN     "userId" TEXT NOT NULL DEFAULT 'temp-user-id';

-- AddForeignKey
ALTER TABLE "Menu" ADD CONSTRAINT "Menu_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Food" ADD CONSTRAINT "Food_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
