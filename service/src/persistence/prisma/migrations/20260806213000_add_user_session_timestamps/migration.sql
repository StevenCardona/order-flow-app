-- AlterTable
ALTER TABLE "users" ADD COLUMN "session_started_at" TIMESTAMPTZ(6),
ADD COLUMN "session_ended_at" TIMESTAMPTZ(6);
