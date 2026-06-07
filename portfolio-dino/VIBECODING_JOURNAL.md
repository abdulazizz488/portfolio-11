<!-- # 📓 VIBECODING JOURNAL — Portfolio Dino

> **Penulis:** Abdul 'Aziz
> **Kelas:** XI RPL
> **Proyek:** Web Portofolio Personal (SPA React)
> **Periode:** Mei 2026

---

## 1. 📦 Definisi Stack & Arsitektur

### Stack yang Digunakan

| Layer | Teknologi | Alasan |
|-------|-----------|--------|
| **Build Tool** | Vite 8 | Cepat dalam development (HMR), konfigurasi minimal, dan sudah menjadi standar industri untuk project React modern |
| **UI Library** | React 19 | Komponen berbasis fungsi, hooks memudahkan state management, dan ecosystem yang luas |
| **Routing** | react-router-dom 7 | SPA wajib memiliki navigasi tanpa reload halaman; library ini paling mature untuk React |
| **Styling** | CSS Murni (Vanilla CSS) | Tidak boleh menggunakan framework CSS sesuai ketentuan tugas |
| **Storage** | localStorage | Menyimpan data buku tamu (guestbook) dan draft form agar tidak hilang saat refresh |
| **Deployment** | Vercel | Gratis, integrasi langsung dengan GitHub, dan mendukung SPA routing secara bawaan |

### Struktur Folder

```
portfolio-dino/
├── public/              # File statis (favicon, icons)
├── src/
│   ├── assets/          # Gambar dan aset statis
│   ├── components/      # Komponen reusable (Hero, Navbar, Footer, ProjectCard, dll)
│   ├── data/            # Data statis dalam format JSON/Array of Objects
│   ├── pages/           # Halaman utama (Home, About, Project, Contact)
│   ├── styles/          # File CSS per komponen/halaman
│   ├── App.jsx          # Root component dengan routing
│   └── main.jsx         # Entry point React
├── index.html
├── vite.config.js
└── package.json
```

**Mengapa struktur ini?**

- **Pemisahan komponen & halaman**: Setiap `pages/` adalah satu rute utuh, sementara `components/` berisi potongan UI yang bisa dipakai ulang (seperti `ProjectCard`, `SkillCard`, `ContactForm`). Ini membuat kode mudah diubah dan dikembangkan.
- **CSS per komponen**: Setiap komponen punya file CSS sendiri di `styles/`. Ini mencegah bentrok nama kelas dan membuat styling lebih terorganisir dibanding satu file CSS raksasa.
- **Data terpusat**: File `data/projects.js` menyimpan semua data project dalam satu tempat. Halaman `Project.jsx` tinggal meng-import dan me-render dengan `.map()`.

---

## 2. 💡 Strategi Prompting

Berikut adalah prompt utama yang saya berikan kepada AI selama proses vibecoding:

### Prompt 1: Membuat Routing SPA dan Struktur Halaman

```
Saya ingin membuat web portofolio pribadi menggunakan React + Vite.
Bantu saya setup routing dengan react-router-dom untuk 4 halaman:
- Home (/) — hero section + ringkasan
- About (/about) — profil, pendidikan, skills
- Project (/project) — daftar project menggunakan .map()
- Contact (/contact) — form dengan useState

Buat juga Navbar dengan NavLink yang aktif, dan Footer.
Gunakan CSS murni, jangan Tailwind atau Bootstrap.
```

**Mengapa prompt ini?** Saya ingin memastikan AI langsung membuat kerangka utama aplikasi: routing, navigasi, dan halaman dasar. Dengan menyebutkan secara spesifik fitur yang wajib ada (.map(), useState, CSS murni), AI tidak akan membuat asumsi yang salah.

### Prompt 2: Membuat Guestbook dengan localStorage

```
Buat form kontak yang menyimpan data ke localStorage sebagai buku tamu.
- Input: Nama, Email, Pesan
- Data disimpan ke localStorage dengan key "guestbook"
- Tampilkan daftar pesan yang sudah dikirim di bawah form
- Gunakan useState untuk mengelola input form
- Ada tombol hapus untuk setiap pesan
- Data tidak hilang meskipun halaman di-refresh
```

**Mengapa prompt ini?** Fitur localStorage adalah syarat wajib tugas. Saya perlu memastikan AI mengimplementasikan dua hal sekaligus: form dengan controlled inputs (useState) dan persistensi data (localStorage). Saya juga meminta tombol hapus agar ada fitur interaktif tambahan.

---

## 3. 🔧 Log Problem Solving

### Masalah: Form Input Hilang Saat Halaman Di-Refresh (Draft Form Persistence)

**Gejala:** Saat mengisi form kontak (Nama, Email, Pesan), jika halaman tidak sengaja di-refresh, semua teks yang sudah diketik hilang. Pengguna harus mengetik ulang dari awal.

**Penyelidikan:** Setelah membaca kode `ContactForm.jsx`, saya sadar bahwa `useState` hanya menyimpan data di memori (RAM). Begitu React di-mount ulang karena refresh, state kembali ke nilai awal (`{ name: "", email: "", message: "" }`). Kode saat itu hanya menyimpan data ke localStorage **setelah tombol Kirim ditekan**, bukan saat pengguna mengetik.

**Solusi:** Saya mengarahkan AI untuk menambahkan logika yang menyimpan draft form ke localStorage setiap kali pengguna mengetik, dan mengisi ulang form dari localStorage saat komponen pertama kali dimuat. Berikut perubahan yang dilakukan:

1. **Menyimpan draft saat mengetik:** Di fungsi `handleChange`, setelah `setForm`, tambahkan `localStorage.setItem("contactDraft", JSON.stringify(newForm))`.
2. **Mengisi form dari localStorage:** Di `useState`, gunakan fungsi inisialisasi yang membaca `localStorage.getItem("contactDraft")`.
3. **Menghapus draft setelah submit:** Saat form berhasil dikirim, hapus `contactDraft` dari localStorage.

Dengan ini, jika pengguna mengetik setengah jalan lalu me-refresh halaman, teksnya tetap muncul karena React mengambil data dari localStorage saat inisialisasi state.

**Kode hasil akhir (intisari logika):**

```jsx
const [form, setForm] = useState(() => {
  const draft = localStorage.getItem("contactDraft");
  return draft ? JSON.parse(draft) : { name: "", email: "", message: "" };
});

const handleChange = (e) => {
  const updated = { ...form, [e.target.name]: e.target.value };
  setForm(updated);
  localStorage.setItem("contactDraft", JSON.stringify(updated));
};
```

**Pesan yang dipetik:** Saya belajar bahwa `useState` bisa menerima fungsi inisialisasi (bukan hanya nilai langsung) untuk membaca data dari penyimpanan eksternal seperti localStorage. Ini menjadi pola yang berguna untuk berbagai fitur yang membutuhkan persistensi data di sisi klien. -->
