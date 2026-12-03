-- Add required product fields, filling existing rows before enforcing NOT NULL.
ALTER TABLE "Producto" ADD COLUMN "precio" DOUBLE PRECISION;
ALTER TABLE "Producto" ADD COLUMN "stock" INTEGER;

UPDATE "Producto"
SET "precio" = 0, "stock" = 0
WHERE "precio" IS NULL OR "stock" IS NULL;

ALTER TABLE "Producto" ALTER COLUMN "precio" SET NOT NULL;
ALTER TABLE "Producto" ALTER COLUMN "stock" SET NOT NULL;
