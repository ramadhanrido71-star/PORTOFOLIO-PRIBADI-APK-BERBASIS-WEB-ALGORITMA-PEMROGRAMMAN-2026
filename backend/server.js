
import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// API utama
app.get("/", (req, res) => {
  res.json({
    message: "RIDHO PERSONAL PROFILE API",
    status: "Backend aktif"
  });
});

// Mengambil data profil
app.get("/api/profile", (req, res) => {

  const profile = db.prepare(
    "SELECT * FROM profile WHERE id = 1"
  ).get();

  res.json(profile);

});

// Mengambil daftar project
app.get("/api/projects", (req, res) => {

  const projects = db.prepare(
    "SELECT * FROM projects ORDER BY id DESC"
  ).all();

  res.json(projects);

});

// Mengirim pesan pengunjung
app.post("/api/messages", (req, res) => {

  const { name, email, message } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !message?.trim()
  ) {
    return res.status(400).json({
      error: "Semua kolom wajib diisi."
    });
  }

  const result = db.prepare(`
    INSERT INTO messages (name, email, message)
    VALUES (?, ?, ?)
  `).run(
    name.trim(),
    email.trim(),
    message.trim()
  );

  res.status(201).json({
    success: true,
    message: "Pesan berhasil disimpan!",
    id: result.lastInsertRowid
  });

});

// Menjalankan server
app.listen(PORT, () => {
  console.log(
    `Server berjalan di http://localhost:${PORT}`
  );
});
