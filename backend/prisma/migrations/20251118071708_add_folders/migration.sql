-- CreateTable
CREATE TABLE "Folder" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "color" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Folder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_BusinessCard" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "folderId" TEXT,
    "imageUrl" TEXT NOT NULL,
    "contactName" TEXT,
    "company" TEXT,
    "jobTitle" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "note" TEXT,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "latitude" REAL,
    "longitude" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "BusinessCard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "BusinessCard_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_BusinessCard" ("company", "contactName", "createdAt", "email", "id", "imageUrl", "jobTitle", "latitude", "longitude", "note", "phone", "tags", "updatedAt", "userId", "website") SELECT "company", "contactName", "createdAt", "email", "id", "imageUrl", "jobTitle", "latitude", "longitude", "note", "phone", "tags", "updatedAt", "userId", "website" FROM "BusinessCard";
DROP TABLE "BusinessCard";
ALTER TABLE "new_BusinessCard" RENAME TO "BusinessCard";
CREATE INDEX "BusinessCard_userId_idx" ON "BusinessCard"("userId");
CREATE INDEX "BusinessCard_folderId_idx" ON "BusinessCard"("folderId");
CREATE INDEX "BusinessCard_contactName_idx" ON "BusinessCard"("contactName");
CREATE INDEX "BusinessCard_company_idx" ON "BusinessCard"("company");
CREATE INDEX "BusinessCard_createdAt_idx" ON "BusinessCard"("createdAt");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Folder_userId_idx" ON "Folder"("userId");

-- CreateIndex
CREATE INDEX "Folder_name_idx" ON "Folder"("name");
