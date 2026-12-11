
import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(
  fileURLToPath(import.meta.url)
);

// Membuat folder database
const databaseFolder = path.join(
  __dirname,
  "database"
);

if (!fs.existsSync(databaseFolder)) {
  fs.mkdirSync(databaseFolder, { recursive: true });
}

// Membuat koneksi database
const db = new Database(
  path.join(databaseFolder, "profile.db")
);

// Membuat tabel
db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    nim TEXT,
    university TEXT,
    major TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    technology TEXT
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Memasukkan data profil awal
const profile = db.prepare(
  "SELECT COUNT(*) AS total FROM profile"
).get();

if (profile.total === 0) {
  db.prepare(`
    INSERT INTO profile
    (id, name, nim, university, major, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    1,
    "Mohamad Ridho Sunami",
    "I2610921",
    "Universitas Djuanda Bogor",
    "Ilmu Komputer",
    "Mahasiswa yang sedang mencari ilmu dan improve diri."
  );
}

// WAJIB ADA
export default db;
