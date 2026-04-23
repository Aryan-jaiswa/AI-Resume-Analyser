import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seedData } from "./seedData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "..", "data");
const dbPath = path.join(dataDir, "db.json");

let writeQueue = Promise.resolve();

const clone = (value) => JSON.parse(JSON.stringify(value));

export const ensureDb = async () => {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify(seedData, null, 2), "utf8");
  }
};

export const readDb = async () => {
  await ensureDb();
  const raw = await fs.readFile(dbPath, "utf8");
  return JSON.parse(raw);
};

export const writeDb = async (nextDb) => {
  await ensureDb();
  writeQueue = writeQueue.then(() =>
    fs.writeFile(dbPath, JSON.stringify(nextDb, null, 2), "utf8"),
  );
  await writeQueue;
  return nextDb;
};

export const updateDb = async (updater) => {
  const current = await readDb();
  const nextDb = await updater(clone(current));
  await writeDb(nextDb);
  return nextDb;
};
