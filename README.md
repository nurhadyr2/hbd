# 🎂 Web Ucapan Ulang Tahun (Next.js)

## Ganti isi ucapan
Edit bagian atas file `app/page.js`:
- `NAMA` — nama yang berulang tahun
- `UMUR` — umur baru
- `PESAN` — isi ucapanmu

## Tambah musik (WAJIB, file belum ada)
Taruh file lagu MP3 kamu di folder `public/` dengan nama:
```
public/birthday-song.mp3
```
Pakai lagu bebas royalti ya (misal dari pixabay.com/music, cari "happy birthday").
Musik otomatis mulai saat lilin ditiup (klik kuenya) — ini cara aman karena browser blokir autoplay.

## Jalankan lokal
```
npm install
npm run dev
```
Buka http://localhost:3000

## Deploy ke Vercel (gratis)
1. Push folder ini ke GitHub (repo baru).
2. Buka vercel.com → Add New Project → Import repo tadi.
3. Framework otomatis terdeteksi Next.js → klik Deploy. Selesai!

Atau tanpa GitHub: `npm i -g vercel` lalu jalankan `vercel` di folder ini.
