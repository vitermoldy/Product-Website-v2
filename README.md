# Product-Website-v2

Forge: hero toko perkakas. Dibuka dengan splash wordmark "Forge" yang ditempa, latar cahaya jendela dari WebGL, lalu foto meja kerja berisi perkakas yang tersusun rapi. Pilih proyek ("Hang a shelf", "Glue-up & clamp", "Cut to size", "First tool kit") dan perkakas yang dibutuhkan terangkat dari meja, judul ikut berganti, dan kit di bawahnya menghitung jumlahnya. Klik perkakas mana pun untuk menambah atau mengeluarkannya dari kit.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5201
npm run build    # typecheck + build ke dist/
npm run preview  # http://localhost:4201, menyajikan dist/
```

Di layar di bawah 1024 px atau dengan "kurangi gerakan" aktif, splash dilewati dan hero langsung tampil.

## Struktur

- Vite + React 19 + TypeScript + Tailwind CSS 4, struktur shadcn (`components.json`, alias `@/` ke `src/`).
- `src/components/ui/forge-hardware-hero.tsx`: komponen hero, disalin apa adanya dari `Prompt.txt`. Dependensi: `motion` dan `lucide-react`.
- `src/components/forge-hardware-hero-demo.tsx`: halaman, berisi data toko dari demo prompt (kategori, perkakas, proyek, teks).
- `public/forge/`: foto meja kerja dan potongan tiap perkakas. `public/fonts/`: subset Archivo dan Geist Mono. Di prompt keduanya ditanam sebagai base64; di sini disimpan sebagai file agar bundle JavaScript tetap kecil.

Komponen shadcn baru masuk ke `src/components/ui` (`npx shadcn@latest add <nama>`), sesuai alias `ui` di `components.json`. Folder ini penting karena CLI shadcn dan alias `@/components/ui` mengandalkannya.
