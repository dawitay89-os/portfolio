/**
 * Push schema + seed to Neon via HTTP API (port 443).
 * Run with: node scripts/neon-setup.mjs
 */
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Read DATABASE_URL from .env
const envFile = readFileSync(join(__dirname, "../.env"), "utf8");
const match = envFile.match(/^DATABASE_URL="?([^"\n]+)"?/m);
if (!match) { console.error("DATABASE_URL not found in .env"); process.exit(1); }
const DATABASE_URL = match[1];

console.log("🔗 Connecting via Neon serverless HTTP...");
const sql = neon(DATABASE_URL);

// Test connection
const [{ connected }] = await sql`SELECT 1 AS connected`;
console.log("✅ Connected to Neon:", connected === 1 ? "yes" : "no");

// ── Create all tables ─────────────────────────────────────────────────────────
console.log("\n📦 Creating schema...");

await sql`DO $$ BEGIN
  CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN');
EXCEPTION WHEN duplicate_object THEN NULL; END $$`;
await sql`DO $$ BEGIN
  CREATE TYPE "ProjectStatus" AS ENUM ('IN_PROGRESS', 'COMPLETED', 'ARCHIVED', 'DRAFT');
EXCEPTION WHEN duplicate_object THEN NULL; END $$`;
await sql`DO $$ BEGIN
  CREATE TYPE "MessageStatus" AS ENUM ('UNREAD', 'READ', 'REPLIED', 'ARCHIVED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$`;

await sql`
  CREATE TABLE IF NOT EXISTS admin_users (
    id            TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    email         TEXT        UNIQUE NOT NULL,
    "passwordHash" TEXT       NOT NULL,
    name          TEXT        NOT NULL,
    role          "Role"      NOT NULL DEFAULT 'ADMIN',
    avatar        TEXT,
    "isActive"    BOOLEAN     NOT NULL DEFAULT TRUE,
    "lastLogin"   TIMESTAMPTZ,
    "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS profiles (
    id               TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    "fullName"       TEXT        NOT NULL,
    title            TEXT        NOT NULL,
    tagline          TEXT,
    bio              TEXT        NOT NULL,
    email            TEXT        NOT NULL,
    phone            TEXT,
    whatsapp         TEXT,
    telegram         TEXT,
    location         TEXT,
    "profileImage"   TEXT,
    "profileImageId" TEXT,
    "yearsExperience" INT        DEFAULT 0,
    "availableForWork" BOOLEAN   NOT NULL DEFAULT TRUE,
    "createdAt"      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"      TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS social_links (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    platform    TEXT        NOT NULL,
    url         TEXT        NOT NULL,
    label       TEXT,
    icon        TEXT,
    "isActive"  BOOLEAN     NOT NULL DEFAULT TRUE,
    "sortOrder" INT         NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS skill_categories (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    name        TEXT        UNIQUE NOT NULL,
    "sortOrder" INT         NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS skills (
    id           TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    name         TEXT        NOT NULL,
    level        INT         NOT NULL DEFAULT 80,
    icon         TEXT,
    color        TEXT,
    "categoryId" TEXT        NOT NULL REFERENCES skill_categories(id) ON DELETE CASCADE,
    "sortOrder"  INT         NOT NULL DEFAULT 0,
    "isVisible"  BOOLEAN     NOT NULL DEFAULT TRUE,
    "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS education (
    id           TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    institution  TEXT        NOT NULL,
    degree       TEXT        NOT NULL,
    field        TEXT        NOT NULL,
    "startDate"  TIMESTAMPTZ NOT NULL,
    "endDate"    TIMESTAMPTZ,
    current      BOOLEAN     NOT NULL DEFAULT FALSE,
    grade        TEXT,
    description  TEXT,
    logo         TEXT,
    "logoId"     TEXT,
    location     TEXT,
    "sortOrder"  INT         NOT NULL DEFAULT 0,
    "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS experiences (
    id           TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    company      TEXT        NOT NULL,
    position     TEXT        NOT NULL,
    "startDate"  TIMESTAMPTZ NOT NULL,
    "endDate"    TIMESTAMPTZ,
    current      BOOLEAN     NOT NULL DEFAULT FALSE,
    description  TEXT        NOT NULL,
    technologies TEXT[]      NOT NULL DEFAULT '{}',
    logo         TEXT,
    "logoId"     TEXT,
    location     TEXT,
    type         TEXT        NOT NULL DEFAULT 'full-time',
    "sortOrder"  INT         NOT NULL DEFAULT 0,
    "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS certifications (
    id              TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    name            TEXT        NOT NULL,
    issuer          TEXT        NOT NULL,
    "issueDate"     TIMESTAMPTZ NOT NULL,
    "expiryDate"    TIMESTAMPTZ,
    "credentialId"  TEXT,
    "credentialUrl" TEXT,
    image           TEXT,
    "imageId"       TEXT,
    "sortOrder"     INT         NOT NULL DEFAULT 0,
    "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS projects (
    id            TEXT           PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    title         TEXT           NOT NULL,
    slug          TEXT           UNIQUE NOT NULL,
    description   TEXT           NOT NULL,
    "shortDesc"   TEXT,
    thumbnail     TEXT,
    "thumbnailId" TEXT,
    technologies  TEXT[]         NOT NULL DEFAULT '{}',
    category      TEXT,
    status        "ProjectStatus" NOT NULL DEFAULT 'COMPLETED',
    "githubUrl"   TEXT,
    "liveUrl"     TEXT,
    featured      BOOLEAN        NOT NULL DEFAULT FALSE,
    published     BOOLEAN        NOT NULL DEFAULT TRUE,
    "startDate"   TIMESTAMPTZ,
    "endDate"     TIMESTAMPTZ,
    "sortOrder"   INT            NOT NULL DEFAULT 0,
    views         INT            NOT NULL DEFAULT 0,
    "createdAt"   TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    "updatedAt"   TIMESTAMPTZ    NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS project_images (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    "projectId" TEXT        NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    url         TEXT        NOT NULL,
    "publicId"  TEXT,
    alt         TEXT,
    "sortOrder" INT         NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS resumes (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    filename    TEXT        NOT NULL,
    url         TEXT        NOT NULL,
    "publicId"  TEXT,
    size        INT,
    "isActive"  BOOLEAN     NOT NULL DEFAULT TRUE,
    version     INT         NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id           TEXT           PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    name         TEXT           NOT NULL,
    email        TEXT           NOT NULL,
    subject      TEXT,
    message      TEXT           NOT NULL,
    phone        TEXT,
    status       "MessageStatus" NOT NULL DEFAULT 'UNREAD',
    "ipAddress"  TEXT,
    "createdAt"  TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    "updatedAt"  TIMESTAMPTZ    NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS blog_posts (
    id           TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    title        TEXT        NOT NULL,
    slug         TEXT        UNIQUE NOT NULL,
    excerpt      TEXT,
    content      TEXT        NOT NULL,
    "coverImage" TEXT,
    "coverId"    TEXT,
    tags         TEXT[]      NOT NULL DEFAULT '{}',
    category     TEXT,
    published    BOOLEAN     NOT NULL DEFAULT FALSE,
    featured     BOOLEAN     NOT NULL DEFAULT FALSE,
    views        INT         NOT NULL DEFAULT 0,
    "readTime"   INT         DEFAULT 0,
    "publishedAt" TIMESTAMPTZ,
    "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS website_settings (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    key         TEXT        UNIQUE NOT NULL,
    value       TEXT        NOT NULL,
    type        TEXT        NOT NULL DEFAULT 'string',
    "group"     TEXT        NOT NULL DEFAULT 'general',
    description TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

await sql`
  CREATE TABLE IF NOT EXISTS activity_logs (
    id          TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    "adminId"   TEXT        NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    action      TEXT        NOT NULL,
    entity      TEXT        NOT NULL,
    "entityId"  TEXT,
    description TEXT,
    "ipAddress" TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;

// Mark prisma migrations as applied (so prisma doesn't complain)
await sql`
  CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
    id                   TEXT         PRIMARY KEY,
    checksum             TEXT         NOT NULL,
    finished_at          TIMESTAMPTZ,
    migration_name       TEXT         NOT NULL,
    logs                 TEXT,
    rolled_back_at       TIMESTAMPTZ,
    started_at           TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    applied_steps_count  INT          NOT NULL DEFAULT 0
  )`;

console.log("✅ Schema created");

// ── Seed ─────────────────────────────────────────────────────────────────────
console.log("\n🌱 Seeding...");

// Admin user
const passwordHash = await bcrypt.hash("Admin@123456", 12);
await sql`
  INSERT INTO admin_users (id, email, "passwordHash", name, role)
  VALUES (gen_random_uuid()::TEXT, 'admin@portfolio.dev', ${passwordHash}, 'Portfolio Admin', 'SUPER_ADMIN')
  ON CONFLICT (email) DO NOTHING`;
console.log("✅ Admin user: admin@portfolio.dev / Admin@123456");

// Profile
await sql`
  INSERT INTO profiles (id, "fullName", title, tagline, bio, email, location, "yearsExperience", "availableForWork")
  VALUES ('default', 'Dawit Aychluhim', 'Full Stack Developer', 'Building modern web experiences',
    'Passionate full-stack developer with expertise in building scalable web applications.',
    'dawitay89@gmail.com', 'Ethiopia', 2, TRUE)
  ON CONFLICT (id) DO NOTHING`;
console.log("✅ Profile seeded");

// Skill categories
const catNames = ["Frontend", "Backend", "Database", "DevOps & Tools"];
const catIds = {};
for (let i = 0; i < catNames.length; i++) {
  const name = catNames[i];
  const id = `cat-${i + 1}`;
  await sql`INSERT INTO skill_categories (id, name, "sortOrder") VALUES (${id}, ${name}, ${i + 1}) ON CONFLICT (name) DO NOTHING`;
  catIds[name] = id;
}

// Skills
const skills = [
  { name: "React", level: 92, cat: "Frontend", color: "#61DAFB", order: 1 },
  { name: "Next.js", level: 90, cat: "Frontend", color: "#000000", order: 2 },
  { name: "TypeScript", level: 88, cat: "Frontend", color: "#3178C6", order: 3 },
  { name: "Tailwind CSS", level: 95, cat: "Frontend", color: "#06B6D4", order: 4 },
  { name: "Node.js", level: 88, cat: "Backend", color: "#339933", order: 1 },
  { name: "NestJS", level: 85, cat: "Backend", color: "#E0234E", order: 2 },
  { name: "PostgreSQL", level: 82, cat: "Database", color: "#4169E1", order: 1 },
  { name: "Prisma", level: 85, cat: "Database", color: "#2D3748", order: 2 },
  { name: "Docker", level: 75, cat: "DevOps & Tools", color: "#2496ED", order: 1 },
  { name: "Git", level: 92, cat: "DevOps & Tools", color: "#F05032", order: 2 },
];
for (const s of skills) {
  await sql`INSERT INTO skills (name, level, color, "categoryId", "sortOrder") VALUES (${s.name}, ${s.level}, ${s.color}, ${catIds[s.cat]}, ${s.order}) ON CONFLICT DO NOTHING`.catch(() => { });
}
console.log("✅ Skills seeded");

// Social links
const socials = [
  { platform: "github", url: "https://github.com/dawitay89-os", label: "GitHub", order: 1 },
  { platform: "linkedin", url: "https://linkedin.com/in/dawitay89", label: "LinkedIn", order: 2 },
  { platform: "youtube", url: "https://www.youtube.com/@YekatitTube-o6k", label: "YouTube", order: 3 },
  { platform: "telegram", url: "https://t.me/dawitay89", label: "Telegram", order: 4 },
];
for (const s of socials) {
  await sql`INSERT INTO social_links (platform, url, label, "sortOrder", "isActive") VALUES (${s.platform}, ${s.url}, ${s.label}, ${s.order}, TRUE) ON CONFLICT DO NOTHING`.catch(() => { });
}
console.log("✅ Social links seeded");

// Settings
const settings = [
  { key: "site_title", value: "Dawit Aychluhim — Full Stack Developer", type: "string", group: "general" },
  { key: "site_description", value: "Full Stack Developer specializing in React, Next.js, and NestJS", type: "string", group: "seo" },
  { key: "contact_email", value: "dawitay89@gmail.com", type: "string", group: "contact" },
  { key: "show_blog", value: "true", type: "boolean", group: "features" },
  { key: "show_hire_me", value: "true", type: "boolean", group: "features" },
];
for (const s of settings) {
  await sql`INSERT INTO website_settings (key, value, type, "group") VALUES (${s.key}, ${s.value}, ${s.type}, ${s.group}) ON CONFLICT (key) DO NOTHING`;
}
console.log("✅ Settings seeded");

// Sample project
await sql`
  INSERT INTO projects (title, slug, description, "shortDesc", technologies, category, status, "githubUrl", featured, published)
  VALUES ('Portfolio Website', 'portfolio-website',
    'Full-stack interactive portfolio built with Next.js, NestJS, Three.js and PostgreSQL.',
    'Full-stack portfolio with admin dashboard',
    ARRAY['Next.js','NestJS','PostgreSQL','Three.js','Tailwind CSS'],
    'Web App', 'COMPLETED', 'https://github.com/dawitay89-os/portfolio', TRUE, TRUE)
  ON CONFLICT (slug) DO NOTHING`;
console.log("✅ Sample project seeded");

console.log("\n🎉 Done! Database is ready.");
console.log("📧 admin@portfolio.dev  |  🔑 Admin@123456");
