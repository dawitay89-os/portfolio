import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const envFile = readFileSync(join(__dirname, "../.env"), "utf8");
const match = envFile.match(/^DATABASE_URL="?([^"\n]+)"?/m);
const DATABASE_URL = match[1];

// Use WebSocket so the Pool connects over port 443, not 5432
neonConfig.webSocketConstructor = ws;

console.log("Testing PrismaNeon adapter (via WebSocket/443)...");
const pool = new Pool({ connectionString: DATABASE_URL });
const adapter = new PrismaNeon(pool);
const prisma = new PrismaClient({ adapter });

try {
  const rows = await prisma.adminUser.findMany();
  console.log("✅ Query success! Admin rows:", rows.length);
  for (const r of rows) console.log("  -", r.email, r.name);
} catch (e) {
  console.error("❌ Error:", e.message);
} finally {
  await prisma.$disconnect();
}
