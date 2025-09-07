import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Endpoint utama untuk ambil berita via proxy
app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: "URL wajib diisi" });

  try {
    const response = await fetch(url);
    const data = await response.text();
    res.send(data);
  } catch (error) {
    console.error("Proxy gagal:", error);
    res.status(500).json({ error: "Gagal mengambil data" });
  }
});

app.listen(PORT, () => console.log(`✅ Server jalan di port ${PORT}`));