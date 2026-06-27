# 🌦 Weather Finder App

## Deskripsi Aplikasi

Weather Finder adalah aplikasi mobile berbasis React Native yang digunakan untuk mencari informasi cuaca suatu kota secara real-time menggunakan Open-Meteo API.

Pengguna dapat melihat suhu saat ini, kondisi cuaca, suhu maksimum dan minimum harian, kecepatan angin, serta menyimpan kota favorit untuk diakses kembali dengan mudah.

---

## Fitur Aplikasi

### Level 1 (Wajib)

✅ Pencarian cuaca berdasarkan nama kota

✅ Menampilkan suhu saat ini

✅ Menampilkan kondisi cuaca

✅ Loading State

✅ Error State

✅ Empty State

---

### Level 2 (Fitur yang Dipilih)

✅ Debounce Search (500ms)

Mencegah request API berulang saat pengguna sedang mengetik.

✅ Pull To Refresh

Memperbarui data cuaca dengan menarik layar ke bawah.

✅ Riwayat Pencarian

Menyimpan beberapa kota yang pernah dicari sebelumnya.

✅ Animasi Fade In

Animasi muncul saat data cuaca berhasil ditampilkan.

---

### Level 3

✅ Penyimpanan Kota Favorit menggunakan AsyncStorage

✅ Multi City List

✅ Data Persisten dengan AsyncStorage

---

## Screenshot Aplikasi

### 1. Tampilan Awal (Empty State)

![Empty State](assets/satu.jpeg)

Menampilkan halaman awal sebelum pengguna melakukan pencarian.

---

### 2. Loading State

![Loading State](assets/33.jpeg)

Menampilkan indikator loading saat aplikasi mengambil data dari API.

---

### 3. Hasil Pencarian Berhasil

![Success State](assets/2.jpeg)

Menampilkan informasi cuaca yang berhasil diperoleh dari API.

---

### 4. Error State

![Error State](assets/empat.jpeg)

Menampilkan pesan kesalahan ketika kota tidak ditemukan.

---

## Teknologi yang Digunakan

* React Native
* Expo
* JavaScript (ES6)
* Open-Meteo API
* AsyncStorage
* React Hooks
* Animated API

---

## API yang Digunakan

### Geocoding API

https://geocoding-api.open-meteo.com/v1/search

### Weather Forecast API

https://api.open-meteo.com/v1/forecast

---

## Cara Menjalankan Aplikasi

### 1. Clone Repository

```bash
git clone <repository-url>
```

### 2. Install Dependency

```bash
npm install
```

### 3. Install AsyncStorage

```bash
npx expo install @react-native-async-storage/async-storage
```

### 4. Jalankan Aplikasi

```bash
npx expo start
```

### 5. Jalankan di Expo Go

* Install aplikasi Expo Go pada smartphone.
* Scan QR Code yang muncul pada terminal atau browser.
* Aplikasi akan terbuka pada perangkat.

---

## Tech Stack

* React Native
* Expo
* AsyncStorage
* Open-Meteo API

---

## Link Expo Snack

Tambahkan link Expo Snack di bawah ini:

https://snack.expo.dev/@indri0606/blissful-red-stroopwafel
