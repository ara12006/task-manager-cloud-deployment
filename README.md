# Task Manager Cloud

Aplikasi **Task Manager** berbasis React yang mendemonstrasikan **manajemen state efektif di
client-side** sekaligus **deployment otomatis ke cloud (GitHub Pages)** menggunakan CI/CD —
proyek untuk Pertemuan 15 mata kuliah Pemrograman Web (Sub-CPMK-3.3).

🔗 **Demo:** https://ara12006.github.io/task-manager-cloud-deployment/
*(aktif setelah GitHub Pages diaktifkan & workflow pertama selesai berjalan — lihat bagian Deployment)*

---

## 📋 Deskripsi Singkat (untuk submission LMS)

> Proyek ini adalah aplikasi web **Task Manager** yang dibangun menggunakan **React + Vite**
> dengan pengelolaan state di sisi client menggunakan **React Context API dan `useReducer`**,
> serta persistensi data melalui **localStorage** agar data tugas tidak hilang saat halaman
> di-refresh. Aplikasi mendukung penambahan, pengeditan, penghapusan, penandaan selesai, filter
> (semua/aktif/selesai), dan penghitungan statistik tugas secara real-time — seluruhnya dikelola
> tanpa backend/database eksternal.
>
> Untuk aspek deployment, proyek ini dilengkapi **konfigurasi environment variable** (`.env`)
> yang terpisah dari kode, serta **pipeline CI/CD dengan GitHub Actions** yang secara otomatis
> menjalankan build dan unit test (Vitest) setiap kali ada perubahan kode, lalu men-deploy hasil
> build ke **GitHub Pages** setiap kali kode di-push ke branch `main`. GitHub Pages menyediakan
> **sertifikat SSL/HTTPS otomatis**, sehingga aplikasi dapat diakses secara aman melalui domain
> `github.io` atau domain kustom. Dependabot juga dikonfigurasi untuk pemeliharaan dependensi
> secara berkala, sesuai konsep monitoring dan maintenance pasca-deployment yang dipelajari pada
> Pertemuan 15.

---

## ✨ Fitur

- **Tambah / edit / hapus tugas** dengan judul dan prioritas (Rendah/Normal/Tinggi).
- **Tandai selesai** melalui checkbox, dengan indikator visual (coret teks).
- **Filter** tugas: Semua, Aktif, Selesai.
- **Hapus semua tugas selesai** sekaligus.
- **Statistik real-time**: jumlah tugas aktif & selesai.
- **Persistensi client-side**: data tersimpan di `localStorage`, tetap ada setelah refresh.
- **Konfigurasi environment** via file `.env` (judul aplikasi, key penyimpanan).

## 🧱 Tech Stack

| Layer               | Teknologi                                   |
| ------------------- | -------------------------------------------- |
| UI Framework        | React 18                                     |
| Build Tool          | Vite 5                                       |
| State Management    | React Context API + `useReducer`             |
| Persistensi Client  | `localStorage`                               |
| Testing             | Vitest + React Testing Library                |
| CI/CD               | GitHub Actions                               |
| Hosting/Cloud       | GitHub Pages                                 |
| Maintenance         | Dependabot (auto dependency updates)          |

## 📂 Struktur Proyek

```
task-manager-cloud-deployment/
├── .github/
│   ├── workflows/deploy.yml   # Pipeline CI/CD (build → test → deploy)
│   └── dependabot.yml         # Pemeliharaan dependensi otomatis
├── src/
│   ├── components/            # Header, TaskForm, TaskList, TaskItem, FilterBar, Footer
│   ├── context/TaskContext.jsx # Provider state global (Context API)
│   ├── reducers/taskReducer.js # Reducer murni (mudah di-unit test)
│   ├── hooks/useTasks.js      # Custom hook untuk konsumsi context
│   ├── utils/                 # storage.js (localStorage), id.js (generator ID)
│   └── test/setup.js          # Setup Vitest + jest-dom
├── .env.example                # Contoh variabel lingkungan
├── vite.config.js
└── package.json
```

## 🧠 Arsitektur State Management

```mermaid
flowchart LR
    UI[Komponen UI] -- dispatch action --> Reducer[taskReducer]
    Reducer -- state baru --> Context[TaskContext Provider]
    Context -- state --> UI
    Context -- useEffect --> Storage[(localStorage)]
    Storage -- load saat mount --> Context
```

Semua perubahan data (tambah/edit/hapus/toggle/filter) dikirim sebagai **action** ke satu
`reducer` terpusat, mengikuti pola yang sama seperti Redux namun tanpa dependency tambahan —
cocok untuk aplikasi skala kecil-menengah, sekaligus mudah diuji karena reducer adalah fungsi
murni (lihat `src/reducers/taskReducer.test.js`).

## 🚀 Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Salin file environment
cp .env.example .env

# 3. Jalankan mode development
npm run dev

# 4. Jalankan unit test
npm test

# 5. Build untuk production
npm run build
npm run preview
```

## ⚙️ Environment Variables

| Variabel            | Deskripsi                                      | Default                  |
| -------------------- | ----------------------------------------------- | ------------------------- |
| `VITE_APP_TITLE`     | Judul yang ditampilkan di header aplikasi        | `Task Manager Cloud`      |
| `VITE_STORAGE_KEY`   | Key localStorage untuk menyimpan data tugas      | `task_manager_tasks_v1`   |

> Vite hanya mengekspos variabel yang diawali `VITE_` ke kode client — ini mencegah rahasia
> server (jika ada) tidak sengaja ter-bundle ke aplikasi frontend.

## ☁️ Deployment & CI/CD (GitHub Pages + GitHub Actions)

Pipeline didefinisikan di [.github/workflows/deploy.yml](.github/workflows/deploy.yml) dan terdiri dari dua job:

1. **`build-and-test`** (Continuous Integration) — berjalan di setiap push/PR:
   - Checkout kode → setup Node.js 20 → `npm ci` → `npm test` (Vitest) → `npm run build`.
   - Environment variable untuk build diambil dari **GitHub Actions repository variables**
     (Settings → Secrets and variables → Actions → *Variables*), mensimulasikan pemisahan
     konfigurasi development vs production seperti dibahas di materi.
2. **`deploy`** (Continuous Deployment) — hanya berjalan setelah job pertama sukses **dan**
   push terjadi di branch `main`:
   - Mengunggah hasil build (`dist/`) sebagai Pages artifact, lalu men-deploy ke GitHub Pages.

### Langkah aktivasi (sekali saja, dilakukan lewat GitHub web setelah repo dibuat)

1. Push proyek ini ke GitHub (lihat bagian di bawah).
2. Buka repo → **Settings → Pages** → pada **Source**, pilih **GitHub Actions**.
3. Push/merge ke branch `main` → tab **Actions** akan menjalankan pipeline di atas secara otomatis.
4. Setelah selesai, aplikasi bisa diakses di https://ara12006.github.io/task-manager-cloud-deployment/.

### Domain Kustom & SSL

GitHub Pages otomatis menerbitkan **sertifikat SSL/TLS gratis (Let's Encrypt)** untuk domain
`github.io` maupun domain kustom. Untuk memakai domain sendiri:

1. Tambahkan file `public/CNAME` berisi domain kustom, contoh: `taskmanager.namadomainanda.com`.
2. Di penyedia domain, buat DNS record `CNAME` yang mengarah ke `<username>.github.io`.
3. Di **Settings → Pages**, masukkan custom domain yang sama, lalu aktifkan **Enforce HTTPS**.

## 📊 Monitoring & Pemeliharaan

- **Status pipeline**: tab **Actions** pada repo menampilkan histori tiap build/test/deploy
  (berhasil/gagal) — setara dengan konsep monitoring CI/CD pada materi.
- **Pemeliharaan dependensi**: [.github/dependabot.yml](.github/dependabot.yml) memeriksa
  pembaruan paket npm & GitHub Actions setiap minggu dan membuka PR otomatis.
- **Uptime/availability**: untuk static hosting seperti GitHub Pages, ketersediaan dapat
  dipantau tambahan dengan layanan gratis seperti UptimeRobot atau Better Uptime bila
  diperlukan pemantauan pihak ketiga.

## 🧪 Testing

- `src/reducers/taskReducer.test.js` — unit test logika state (tambah, toggle, hapus, filter,
  clear completed) sebagai fungsi murni.
- `src/components/TaskForm.test.jsx` — test integrasi komponen menggunakan React Testing
  Library untuk memastikan form benar-benar menambahkan tugas ke state global.

Jalankan semua test dengan:

```bash
npm test
```

## 🔒 Catatan Keamanan Dependensi

`npm audit` melaporkan advisory `esbuild` ([GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99))
yang hanya berdampak pada **dev server** Vite (bisa menerima request cross-origin saat
`npm run dev` aktif). Paket `vite` utama sudah di-pin ke `6.4.3` yang memperbaiki isu ini untuk
`npm run dev` dan `npm run build`. Sisa advisory berasal dari salinan internal `vite`/`esbuild`
yang dibundel oleh `vitest` sendiri — hanya terpakai saat `npm test` berjalan (proses CLI
sekali jalan tanpa dev server yang terbuka ke jaringan) dan **tidak pernah ikut ter-build** ke
`dist/` yang di-deploy ke GitHub Pages. Perbaikan penuh membutuhkan upgrade mayor ke
`vitest@4`, yang saat dicoba menyebabkan seluruh test suite gagal (breaking change pada API
internal) — sehingga versi stabil `vitest@2.1.9` dipertahankan.

## 📚 Kaitan dengan Materi Pertemuan 15

| Konsep di Materi                          | Implementasi di Proyek Ini                                    |
| ------------------------------------------ | ---------------------------------------------------------------|
| Deployment lokal vs cloud                  | Aplikasi di-build lalu di-deploy ke cloud (GitHub Pages)        |
| Pemilihan platform cloud                   | GitHub Pages dipilih karena gratis & terintegrasi native dengan GitHub Actions |
| Konfigurasi environment & dependensi       | `.env` / `.env.example` + `package.json` + repo variables       |
| CI/CD                                       | `.github/workflows/deploy.yml` (build → test → deploy otomatis) |
| Manajemen domain & SSL                     | Dukungan custom domain via `CNAME` + HTTPS otomatis dari GitHub Pages |
| Monitoring & pemeliharaan                  | Tab Actions untuk status deploy + Dependabot untuk update dependensi |

---

## 📝 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran (tugas akademik) mata kuliah Pemrograman Web.
