// URL Shortener - Express + Redis
// Alur: POST /api/shorten simpan "kode -> url asli" di Redis,
// lalu GET /:kode ambil url asli dari Redis dan redirect ke sana.

require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const { createClient } = require('redis');

const app = express();
app.use(express.json());
app.use(express.static('public')); // serve halaman test di public/index.html

// Redis client. REDIS_URL didapat dari dashboard Upstash (format rediss://...)
const redis = createClient({ url: process.env.REDIS_URL });
redis.on('error', (err) => console.error('Redis error:', err));

// Bikin kode pendek acak, contoh: "a1b2c3d4"
function generateShortCode() {
  return crypto.randomBytes(4).toString('hex');
}

app.post('/api/shorten', async (req, res) => {
  const { url } = req.body;

  if (!url || !/^https?:\/\//.test(url)) {
    return res.status(400).json({ error: 'url wajib diisi dan harus diawali http:// atau https://' });
  }

  const code = generateShortCode();
  // Simpan mapping kode -> url asli di Redis (key-value store)
  await redis.set(code, url);

  res.status(201).json({
    code,
    shortUrl: `${req.protocol}://${req.get('host')}/${code}`,
    originalUrl: url,
  });
});

app.get('/:code', async (req, res) => {
  const originalUrl = await redis.get(req.params.code);

  if (!originalUrl) {
    return res.status(404).json({ error: 'Kode tidak ditemukan' });
  }

  res.redirect(originalUrl);
});

const PORT = process.env.PORT || 3000;

async function start() {
  await redis.connect();
  console.log('Terhubung ke Redis');
  app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
}

start();
