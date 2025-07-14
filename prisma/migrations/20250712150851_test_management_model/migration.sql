/*
  Warnings:

  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "password",
ADD COLUMN     "hashedPassword" TEXT;

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeamSettings" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "notificationsEnabled" BOOLEAN NOT NULL DEFAULT true,
    "autoAnalyzeReports" BOOLEAN NOT NULL DEFAULT true,
    "defaultEnvironment" TEXT NOT NULL DEFAULT 'DEV',
    "customSettings" JSONB,

    CONSTRAINT "TeamSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeamInvite" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeamInvite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeamMember" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "settings" JSONB,

    CONSTRAINT "TeamMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestProject" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "teamId" TEXT,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "framework" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "description" TEXT,
    "config" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastRun" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "TestProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestEnvironment" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "variables" JSONB NOT NULL,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "TestEnvironment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestFeature" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "dataFiles" TEXT[],
    "description" TEXT,
    "tags" TEXT[],
    "config" JSONB,

    CONSTRAINT "TestFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestDependency" (
    "id" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "dependencyType" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "version" TEXT,
    "config" JSONB,

    CONSTRAINT "TestDependency_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestAnalysis" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "executionId" TEXT,
    "summary" TEXT NOT NULL,
    "insights" TEXT[],
    "recommendations" TEXT[],
    "riskAreas" TEXT[],
    "performanceMetrics" JSONB NOT NULL,
    "aiModel" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TestAnalysis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestHistory" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "projectId" TEXT,
    "testName" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "environment" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3),
    "duration" INTEGER,
    "success" BOOLEAN,
    "errorLog" TEXT,
    "reportPath" TEXT,
    "metrics" JSONB,

    CONSTRAINT "TestHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeamSettings_teamId_key" ON "TeamSettings"("teamId");

-- CreateIndex
CREATE UNIQUE INDEX "TeamInvite_token_key" ON "TeamInvite"("token");

-- CreateIndex
CREATE INDEX "TeamInvite_email_idx" ON "TeamInvite"("email");

-- CreateIndex
CREATE UNIQUE INDEX "TeamMember_teamId_userId_key" ON "TeamMember"("teamId", "userId");

-- CreateIndex
CREATE INDEX "TestProject_userId_idx" ON "TestProject"("userId");

-- CreateIndex
CREATE INDEX "TestProject_teamId_idx" ON "TestProject"("teamId");

-- CreateIndex
CREATE UNIQUE INDEX "TestProject_userId_name_key" ON "TestProject"("userId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "TestEnvironment_projectId_name_key" ON "TestEnvironment"("projectId", "name");

-- CreateIndex
CREATE INDEX "TestFeature_projectId_idx" ON "TestFeature"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "TestFeature_projectId_path_key" ON "TestFeature"("projectId", "path");

-- CreateIndex
CREATE INDEX "TestDependency_featureId_idx" ON "TestDependency"("featureId");

-- CreateIndex
CREATE INDEX "TestAnalysis_projectId_idx" ON "TestAnalysis"("projectId");

-- CreateIndex
CREATE INDEX "TestAnalysis_executionId_idx" ON "TestAnalysis"("executionId");

-- CreateIndex
CREATE INDEX "TestHistory_userId_idx" ON "TestHistory"("userId");

-- CreateIndex
CREATE INDEX "TestHistory_testName_idx" ON "TestHistory"("testName");

-- CreateIndex
CREATE INDEX "TestHistory_category_idx" ON "TestHistory"("category");

-- AddForeignKey
ALTER TABLE "TeamSettings" ADD CONSTRAINT "TeamSettings_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamInvite" ADD CONSTRAINT "TeamInvite_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamMember" ADD CONSTRAINT "TeamMember_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamMember" ADD CONSTRAINT "TeamMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestProject" ADD CONSTRAINT "TestProject_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestProject" ADD CONSTRAINT "TestProject_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestEnvironment" ADD CONSTRAINT "TestEnvironment_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "TestProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestFeature" ADD CONSTRAINT "TestFeature_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "TestProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestDependency" ADD CONSTRAINT "TestDependency_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "TestFeature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestAnalysis" ADD CONSTRAINT "TestAnalysis_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "TestProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestAnalysis" ADD CONSTRAINT "TestAnalysis_executionId_fkey" FOREIGN KEY ("executionId") REFERENCES "TestHistory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestHistory" ADD CONSTRAINT "TestHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestHistory" ADD CONSTRAINT "TestHistory_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "TestProject"("id") ON DELETE SET NULL ON UPDATE CASCADE;
