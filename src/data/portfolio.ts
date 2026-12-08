// Seluruh isi portofolio (dipindahkan dari data.js lama). Edit di sini.
export type Entry = {
  title: string;
  sub: string;
  period: string;
  desc: string;
  tags?: string;
};

export type Project = {
  title: string;
  sub: string;
  link: string;
  desc: string;
  tags: string;
  icon: "globe" | "droplets";
};

export const home = {
  hi: "Hai, saya",
  name: "Muhamad Rojaka",
  role: "Junior Front End Developer",
  desc: "Mahasiswa S1 Teknik Informatika Institut Teknologi Garut yang berminat berkarier sebagai Front End Developer. Terbuka untuk belajar dan cepat beradaptasi dengan teknologi baru.",
  badge: "FRONT END",
  tag: "S1 TI",
  cardDate: "15 AGUSTUS 2006",
  photo: "/foto.jpg",
  email: "mhmdrojaka@gmail.com",
  phone: "+6281460925961",
  linkedin: "",
  github: "",
};

export const about = {
  title: "Front End Developer. Mahasiswa Teknik Informatika.",
  ttl: "Sumedang, 15 Agustus 2006",
  dom: "Sumedang, Jawa Barat",
  text: "Saya adalah mahasiswa S1 Teknik Informatika Institut Teknologi Garut dengan minat kuat berkarier sebagai Front End Developer. Memiliki pengalaman membangun website melalui proyek SisaKata menggunakan HTML, CSS, dan JavaScript, serta menerapkan algoritma Decision Tree dan K-Nearest Neighbor pada proyek klasifikasi kualitas air layak konsumsi. Terbiasa menggunakan Git dan GitHub untuk mengelola kode. Memiliki pengalaman berorganisasi di OSIS dan Pramuka selama masa SMA.",
};

export const stats = [
  { k: "Kampus", v: "ITG" },
  { k: "Mulai", v: "2024" },
  { k: "Lokasi", v: "Sumedang" },
];

export const focus = [
  { t: "Antarmuka Web", s: "HTML, CSS, JavaScript" },
  { t: "Machine Learning Dasar", s: "Decision Tree & KNN" },
  { t: "Version Control", s: "Git & GitHub" },
];

export const education: Entry[] = [
  {
    title: "Institut Teknologi Garut",
    sub: "S1 Teknik Informatika | Fakultas Ilmu Komputer",
    period: "2024 – Sekarang",
    desc: "",
  },
  { title: "SMA 13 Garut", sub: "", period: "2021 – 2024", desc: "" },
];

export const organizations: Entry[] = [
  {
    title: "OSIS – SMA 13 Garut",
    sub: "Organisasi Siswa Intra Sekolah",
    period: "2022 – 2023",
    desc: "Terlibat dalam kegiatan organisasi siswa di lingkungan sekolah.",
  },
  {
    title: "Pramuka – SMA 13 Garut",
    sub: "Organisasi Kepramukaan",
    period: "2022 – 2024",
    desc: "Aktif mengikuti kegiatan kepramukaan selama 2 tahun.",
  },
];

export const projects: Project[] = [
  {
    title: "SisaKata – Website Ruang Cerita",
    sub: "Proyek Pemrograman Web",
    link: "",
    icon: "globe",
    desc: "Membangun website tempat pengguna mencurahkan isi hati dan membuat karya seperti puisi menggunakan HTML, CSS, dan JavaScript.\nMenerapkan manipulasi DOM untuk menampilkan dan memperbarui konten secara dinamis.\nMenyimpan data pengguna di LocalStorage tanpa backend dan database.\nMengembangkan seluruh tampilan dari awal tanpa framework maupun template.",
    tags: "HTML, CSS, JavaScript, LocalStorage",
  },
  {
    title: "Klasifikasi Kualitas Air Layak Konsumsi",
    sub: "Proyek Machine Learning",
    link: "",
    icon: "droplets",
    desc: "Menerapkan algoritma Decision Tree dan K-Nearest Neighbor untuk mengklasifikasikan kualitas air layak konsumsi.\nMengembangkan model menggunakan Python dan Google Colab.\nMempublikasikan kode proyek di GitHub.",
    tags: "Python, Google Colab, Decision Tree, KNN",
  },
];

// Isi daftar ini jika sudah punya sertifikat; bagian Sertifikasi otomatis muncul.
export const certificates: { title: string; sub: string; date: string }[] = [];

export const skills = [
  { title: "HTML", sub: "Web", level: 85 },
  { title: "CSS", sub: "Web", level: 80 },
  { title: "JavaScript", sub: "Web", level: 75 },
  { title: "Python", sub: "Bahasa", level: 65 },
  { title: "C++", sub: "Bahasa", level: 60 },
  { title: "Git & GitHub", sub: "Tools", level: 70 },
  { title: "Visual Studio Code", sub: "Tools", level: 85 },
  { title: "Google Colab", sub: "Tools", level: 65 },
];
