-- AlterTable: visibilitat per web (360events.cat / 360wedding.cat)
ALTER TABLE "Artista" ADD COLUMN     "mostrarEvents" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "mostrarWedding" BOOLEAN NOT NULL DEFAULT false;
