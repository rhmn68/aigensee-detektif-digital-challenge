# Detektif Digital: Foto Manusia atau Hasil KA?

**Detektif Digital** adalah game simulasi interaktif edukatif yang menantang pemain untuk membedakan antara foto asli jepretan kamera manusia dan citra hasil rekayasa Kecerdasan Artifisial (KA / AI). Game ini dirancang menggunakan teknologi web modern untuk memberikan pengalaman penyelidikan digital yang imersif.

## <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 3 7 9h-4v9H9v-9H5z"/></svg> Fitur Utama

1. **10 Kasus Investigasi**: Menampilkan 10 pasang gambar dari berbagai kategori (potret wajah, detail jari tangan, hewan, pemandangan kota, kacamata reflektif, dll.).
2. **Kaca Pembesar Interaktif**: Arahkan kursor atau sentuh gambar untuk menggunakan kaca pembesar dengan zoom 2.5x guna memindai distorsi piksel halus secara detail.
3. **Petunjuk Detektif**: Panduan khusus di setiap kasus untuk membantu mendeteksi area kelemahan AI yang paling sering terjadi (seperti gigi yang bertumpuk, jari tidak wajar, tulisan acak, atau refleksi yang tidak konsisten).
4. **Analisis Edukatif**: Penjelasan mendalam dalam Bahasa Indonesia setelah setiap jawaban dikirimkan, menjelaskan secara ilmiah kegagalan struktural AI pada gambar tersebut.
5. **Evaluasi Akurasi & Pangkat**: Penilaian skor akhir beserta pemberian pangkat kepangkatan detektif (mulai dari Detektif Amatir hingga Detektif Legendaris) dan lembar review ringkasan kasus.
6. **Desain Cyberpunk Modern**: Antarmuka gelap bertema agensi detektif digital futuristik dengan efek pendaran neon, kisi siber bergerak, dan audio synthesizer internal berbasis Web Audio API.

## <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m8 8-5 4 5 4m8-8 5 4-5 4M14 4l-4 16"/></svg> Tech Stack

- **Framework**: React 19 (TypeScript)
- **Bundler**: Vite 6
- **Styling**: Tailwind CSS v4
- **Ikon**: Lucide React
- **Audio**: Web Audio API Synthesizer (Tanpa file eksternal)

## <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7V4h6l2 3h10v13H3z"/></svg> Struktur Proyek

```text
detektif-digital-challenge/
├── src/
│   ├── components/
│   │   ├── MagnifiedImage.tsx   # Menampilkan gambar dengan lensa pembesar
│   │   └── PortraitWarning.tsx  # Peringatan orientasi layar lanskap
│   ├── data/
│   │   └── questions.ts         # Data 10 kasus (deskripsi, gambar, kunci, penjelasan)
│   ├── hooks/
│   │   └── useGameState.ts      # Pengelolaan status game, skor, dan logika kasus
│   ├── pages/
│   │   ├── splash/
│   │   │   └── SplashPage.tsx   # Halaman beranda misi dossier
│   │   ├── arena/
│   │   │   └── ArenaPage.tsx    # Arena permainan utama dan analisis bukti
│   │   └── result/
│   │       └── ResultPage.tsx   # Halaman hasil akurasi & ringkasan laporan
│   ├── utils/
│   │   └── audio.ts             # Efek suara retro digital
│   ├── App.tsx                  # Root switcher halaman
│   ├── index.css                # Desain sistem dan tema neon cyberpunk
│   ├── main.tsx                 # Mounting React root
│   └── types.ts                 # Definisi tipe data TypeScript
├── index.html                   # HTML Entry Point
├── package.json                 # Pengaturan dependensi & script
├── tsconfig.json                # Konfigurasi TypeScript
├── vite.config.ts               # Konfigurasi bundler Vite
└── README.md                    # Dokumentasi proyek
```

## <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 10 7-10 7z"/></svg> Cara Menjalankan Project

### Prerequisites
- **Node.js** 18+ (disarankan LTS)
- npm (sudah termasuk saat instal Node.js)

### 1. Masuk ke direktori project
```bash
cd detektif-digital-challenge
```

### 2. Instal dependensi
```bash
npm install
```

### 3. Jalankan mode development
```bash
npm run dev
```
Buka di browser: **http://localhost:3000/detektif-digital-challenge/**

> Base path project: `/detektif-digital-challenge/` (lihat `vite.config.ts`).

### 4. Build untuk produksi
```bash
npm run build
```
Hasil build ada di folder `dist/`.

### 5. Jalankan hasil build secara lokal
```bash
npm run preview
```
Lalu buka URL yang muncul di terminal, biasanya:
**http://localhost:4173/detektif-digital-challenge/**

### <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 3 10 18H2zM12 9v5m0 3v1"/></svg> Jangan buka `dist/index.html` dengan drag-and-drop ke browser
Membuka file lewat protokol `file://` akan gagal (CORS / asset tidak termuat). Selalu sajikan `dist/` lewat HTTP, misalnya `npm run preview`, atau deploy ke hosting web.

## Embed di Aplikasi Buku

Simulasi bisa dimuat lewat `<iframe>` di dalam modal/dialog aplikasi host. Tombol **X** di pojok kanan atas halaman utama mengirim pesan ke window parent:

```js
{ type: 'close', source: 'detektif-digital-challenge' }
```

Host cukup mendengarkan pesan tersebut lalu menutup modal-nya:

```js
window.addEventListener('message', (event) => {
  if (event.data?.type === 'close') {
    closeSimulationModal(); // fungsi penutup modal milik host
  }
});
```

Jika simulasi dibuka langsung (bukan iframe), tombol X mencoba `window.close()`, yang hanya berhasil bila tab dibuka lewat `window.open`.
