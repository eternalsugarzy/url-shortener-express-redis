# URL Shortener

Day 8 dari challenge **100 Days 100 Projects**. Bikin URL panjang jadi pendek, mirip bit.ly.

## Deskripsi

- `POST /api/shorten` — kirim `{ "url": "https://..." }`, dapat balasan berisi kode pendek.
- `GET /:code` — buka kode pendek, otomatis redirect ke URL asli.

Redis dipakai sebagai penyimpanan utama untuk mapping `kode -> url asli`, karena Redis itu key-value store yang sangat cepat untuk lookup seperti ini.

## Stack

- Node.js + Express — server & routing
- Redis (Upstash, cloud) — penyimpanan cepat untuk kode pendek -> URL asli
- dotenv — baca konfigurasi dari file `.env`

## Cara Install

```bash
npm install
```

Lalu copy `.env.example` jadi `.env`, dan isi `REDIS_URL` dengan connection string dari dashboard Upstash kamu:

```bash
cp .env.example .env
```

## Cara Menjalankan

```bash
npm start
```

Atau mode dev (auto-restart saat file berubah):

```bash
npm run dev
```

Server jalan di `http://localhost:3000`.

### Contoh pakai

```bash
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d "{\"url\":\"https://example.com\"}"
```

Buka `shortUrl` yang dibalikin di browser, otomatis redirect ke `https://example.com`.
