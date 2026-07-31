# Narwhall MC Website - Setup & Deployment Guide

## 📋 Daftar Isi
1. [Konfigurasi Awal](#konfigurasi-awal)
2. [Deployment ke Railway](#deployment-ke-railway)
3. [Menggunakan Admin Panel](#menggunakan-admin-panel)
4. [Customization](#customization)

---

## 🔧 Konfigurasi Awal

### 1. Update Informasi Server
Edit file `shared/config.ts` untuk mengubah informasi server Anda:

```typescript
export const SERVER_CONFIG = {
  serverName: 'Narwhall MC',
  serverIP: 'play.narwhall.mc',           // ← Ganti dengan IP server Anda
  serverVersion: '1.20.4',
  serverMembers: '500+',
  serverStatus: '24/7',
  
  whatsappNumber: '62812345678',          // ← Ganti dengan nomor WhatsApp Anda
  discordInvite: 'https://discord.gg/narwhall', // ← Ganti dengan invite Discord Anda
  
  serverDescription: 'Jelajahi dunia laut yang penuh petualangan dan keajaiban',
};
```

### 2. Update Logo & Background
Logo dan background sudah terintegrasi dari file yang Anda kirim. Jika ingin mengganti:

1. Upload gambar baru menggunakan: `manus-upload-file --webdev path/to/image.png`
2. Update URL di `client/src/components/Navbar.tsx` (untuk logo)
3. Update URL di `client/src/pages/Home.tsx` (untuk background)

---

## 🚀 Deployment ke Railway

### Prerequisites
- Akun Railway (https://railway.app)
- GitHub account (untuk push code)

### Langkah-Langkah Deployment

#### 1. Siapkan Repository GitHub
```bash
# Inisialisasi git (jika belum)
git init
git add .
git commit -m "Initial commit: Narwhall MC Website"

# Push ke GitHub
git remote add origin https://github.com/username/narwhall-mc-web.git
git branch -M main
git push -u origin main
```

#### 2. Deploy ke Railway
1. Buka https://railway.app dan login
2. Klik "New Project" → "Deploy from GitHub"
3. Pilih repository `narwhall-mc-web`
4. Railway akan auto-detect sebagai Node.js project
5. Klik "Deploy"

#### 3. Setup Environment Variables di Railway
Setelah deployment, setup environment variables:

1. Buka project di Railway
2. Klik tab "Variables"
3. Tambahkan variables berikut (jika belum ada):
   - `DATABASE_URL` - Connection string database (Railway akan auto-generate)
   - `JWT_SECRET` - Secret key untuk session (generate random string)
   - `NODE_ENV` - Set ke `production`

#### 4. Custom Domain (Optional)
1. Di Railway, klik "Settings" → "Domains"
2. Tambahkan custom domain Anda
3. Update DNS records sesuai instruksi Railway

---

## 👨‍💼 Menggunakan Admin Panel

### Login Admin
1. Akses `/admin` di website Anda
2. Klik "Login" (akan redirect ke Manus OAuth)
3. Login dengan akun yang sudah di-promote sebagai admin

### Membuat Admin User
Untuk promote user menjadi admin:

1. Buka database melalui Railway console
2. Run query SQL:
```sql
UPDATE users SET role = 'admin' WHERE openId = 'USER_OPEN_ID';
```

### Fitur Admin Panel

#### 📊 Manajemen Rank
- **Tambah Rank**: Isi form dengan nama, deskripsi, fitur, harga, dan icon URL
- **Hapus Rank**: Klik tombol trash untuk menghapus
- **Edit Rank**: Fitur edit akan ditambahkan di update berikutnya

**Contoh Rank:**
- Nama: VIP
- Deskripsi: Status VIP dengan berbagai keuntungan
- Fitur: 
  - Akses area eksklusif
  - Warna nama khusus
  - Bonus poin harian
- Harga: 50000

#### 🖼️ Manajemen Galeri Member
- **Upload Foto**: Klik "Upload" dan pilih gambar dari komputer
- **Hapus Foto**: Klik tombol trash untuk menghapus
- **Edit Foto**: Fitur edit akan ditambahkan di update berikutnya

**Tips:**
- Gunakan gambar dengan rasio 1:1 (square) untuk hasil terbaik
- Ukuran maksimal: 5MB
- Format: JPG, PNG

#### 💰 Manajemen Top Up Points
- **Tambah Paket**: Isi form dengan nama, jumlah poin, harga, dan deskripsi
- **Hapus Paket**: Klik tombol trash untuk menghapus
- **Edit Paket**: Fitur edit akan ditambahkan di update berikutnya

**Contoh Paket:**
- Nama: Starter Pack
- Poin: 100
- Harga: 25000
- Deskripsi: Paket untuk pemula

---

## 🎨 Customization

### Mengubah Tema Warna
Edit `client/src/index.css` untuk mengubah warna tema:

```css
@layer base {
  :root {
    --background: 225 10% 10%;        /* Biru gelap */
    --foreground: 180 100% 50%;       /* Cyan terang */
    --primary: 180 100% 50%;          /* Cyan */
    --primary-foreground: 225 10% 10%; /* Biru gelap */
    /* ... warna lainnya ... */
  }
}
```

### Mengubah Font
Edit `client/index.html` untuk menambahkan Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
```

Kemudian update di `client/src/index.css`:
```css
@layer base {
  body {
    font-family: 'Poppins', sans-serif;
  }
}
```

### Menambah Halaman Baru
1. Buat file baru di `client/src/pages/NewPage.tsx`
2. Import di `client/src/App.tsx`
3. Tambahkan route:
```tsx
<Route path={"/newpage"} component={NewPage} />
```
4. Tambahkan link di navbar

---

## 📱 Responsive Design

Website sudah fully responsive untuk:
- 📱 Mobile (320px - 640px)
- 📱 Tablet (641px - 1024px)
- 🖥️ Desktop (1025px+)

Test responsiveness:
1. Buka DevTools (F12)
2. Klik device toggle (Ctrl+Shift+M)
3. Pilih berbagai ukuran device

---

## 🐛 Troubleshooting

### Database Connection Error
**Solusi:**
1. Pastikan `DATABASE_URL` sudah di-set di Railway
2. Restart server di Railway
3. Check logs di Railway console

### Admin Panel Tidak Bisa Login
**Solusi:**
1. Pastikan user sudah di-promote sebagai admin (role = 'admin')
2. Clear browser cache dan cookies
3. Coba login di incognito window

### Gambar Tidak Muncul di Galeri
**Solusi:**
1. Pastikan format gambar didukung (JPG, PNG)
2. Pastikan ukuran file < 5MB
3. Check console browser untuk error messages

---

## 📞 Support & Contact

Untuk bantuan lebih lanjut:
- 📧 Email: support@narwhall.mc
- 💬 Discord: https://discord.gg/narwhall
- 📱 WhatsApp: +62812345678

---

## 🔐 Security Tips

1. **Jangan share DATABASE_URL** - Simpan di environment variables saja
2. **Update JWT_SECRET** - Generate random string yang kuat
3. **Backup Database** - Railway otomatis backup, tapi buat backup manual juga
4. **Monitor Logs** - Check logs di Railway untuk suspicious activity

---

## 📝 Changelog

### v1.0.0 (Initial Release)
- ✅ Home page dengan hero section
- ✅ Navbar responsive dengan hamburger menu
- ✅ Halaman Rank, Galeri, Top Up
- ✅ Halaman About dan Rules
- ✅ Admin panel dengan CRUD
- ✅ Tema laut dengan animasi gelombang
- ✅ Fully responsive design

### Planned Features
- 🔄 Edit/Update untuk Rank dan Top Up
- 🔄 Upload galeri dari admin panel
- 🔄 Analytics dashboard
- 🔄 Member profile page
- 🔄 Payment integration

---

**Selamat! Website Narwhall MC Anda sudah siap digunakan! 🎉**
