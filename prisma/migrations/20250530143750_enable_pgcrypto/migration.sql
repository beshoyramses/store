-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "id" DROP DEFAULT;

-- RenameIndex
ALTER INDEX "product_slug_idx" RENAME TO "Product_slug_key";
