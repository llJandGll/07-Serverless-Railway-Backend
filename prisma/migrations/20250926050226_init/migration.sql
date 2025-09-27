-- CreateTable
CREATE TABLE "public"."todos" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL DEFAULT '',
    "text" TEXT NOT NULL DEFAULT '',
    "completedAt" TIMESTAMP,

    CONSTRAINT "todos_pkey" PRIMARY KEY ("id")
);
