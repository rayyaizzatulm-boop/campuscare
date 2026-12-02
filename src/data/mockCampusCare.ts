import { Counselor, PracticeSlot, StudentProfile } from '../types/counseling';

export const STUDENT_PROFILE: StudentProfile = {
  id: 'mhs-01',
  namaTampil: 'Nadia Putri Maharani',
  nim: '1301220418',
  programStudi: 'S1 Informatika',
  email: 'nadia.putri@student.kampus.ac.id',
  aliasAnonim: 'Anonim-7Q2',
};

export const INITIAL_COUNSELORS: Counselor[] = [
  {
    id: 'kns-01',
    nama: 'Dr. Ratna Sari Dewi, M.Psi., Psikolog',
    spesialisasi: 'Manajemen Stres Akademik & Kecemasan',
    deskripsiSingkat:
      'Mendampingi mahasiswa dalam mengelola tekanan studi, kecemasan menjelang ujian, dan regulasi emosi sehari-hari.',
    avatarTone: 'teal',
    inisial: 'RD',
    modeLayanan: 'Tatap Muka & Daring',
  },
  {
    id: 'kns-02',
    nama: 'Dimas Prakoso, M.Psi., Psikolog',
    spesialisasi: 'Adaptasi Kampus & Relasi Interpersonal',
    deskripsiSingkat:
      'Membantu proses adaptasi lingkungan perkuliahan, komunikasi asertif, dan keseimbangan aktivitas organisasi.',
    avatarTone: 'blue',
    inisial: 'DP',
    modeLayanan: 'Tatap Muka',
  },
  {
    id: 'kns-03',
    nama: 'Siti Rahmawati, S.Psi., M.Psi., Psikolog',
    spesialisasi: 'Keseimbangan Emosi & Kelelahan Studi',
    deskripsiSingkat:
      'Fokus pada pemulihan kejenuhan belajar, manajemen waktu istirahat, serta penguatan ketahanan diri mahasiswa.',
    avatarTone: 'sage',
    inisial: 'SR',
    modeLayanan: 'Daring',
  },
  {
    id: 'kns-04',
    nama: 'Bagus Hendrawan, M.Psi., Psikolog',
    spesialisasi: 'Pengembangan Diri & Fokus Studi',
    deskripsiSingkat:
      'Mendukung mahasiswa dalam membangun motivasi belajar, mengatasi penundaan akademik, dan transisi karier.',
    avatarTone: 'slate',
    inisial: 'BH',
    modeLayanan: 'Tatap Muka & Daring',
  },
];

export const INITIAL_SLOTS: PracticeSlot[] = [
  // Dr. Ratna Sari Dewi (kns-01)
  {
    id: 'slt-101',
    konselorId: 'kns-01',
    tanggal: '2026-12-03',
    jamMulai: '09:00',
    jamSelesai: '09:50',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 1, Gedung B',
  },
  {
    id: 'slt-102',
    konselorId: 'kns-01',
    tanggal: '2026-12-03',
    jamMulai: '10:00',
    jamSelesai: '10:50',
    status: 'TERISI',
    lokasi: 'Ruang Konseling 1, Gedung B',
  },
  {
    id: 'slt-103',
    konselorId: 'kns-01',
    tanggal: '2026-12-03',
    jamMulai: '13:30',
    jamSelesai: '14:20',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },
  {
    id: 'slt-104',
    konselorId: 'kns-01',
    tanggal: '2026-12-04',
    jamMulai: '09:00',
    jamSelesai: '09:50',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 1, Gedung B',
  },
  {
    id: 'slt-105',
    konselorId: 'kns-01',
    tanggal: '2026-12-04',
    jamMulai: '11:00',
    jamSelesai: '11:50',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },

  // Dimas Prakoso (kns-02)
  {
    id: 'slt-201',
    konselorId: 'kns-02',
    tanggal: '2026-12-03',
    jamMulai: '10:00',
    jamSelesai: '10:50',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 2, Gedung B',
  },
  {
    id: 'slt-202',
    konselorId: 'kns-02',
    tanggal: '2026-12-03',
    jamMulai: '14:00',
    jamSelesai: '14:50',
    status: 'TERISI',
    lokasi: 'Ruang Konseling 2, Gedung B',
  },
  {
    id: 'slt-203',
    konselorId: 'kns-02',
    tanggal: '2026-12-04',
    jamMulai: '13:00',
    jamSelesai: '13:50',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 2, Gedung B',
  },
  {
    id: 'slt-204',
    konselorId: 'kns-02',
    tanggal: '2026-12-05',
    jamMulai: '09:30',
    jamSelesai: '10:20',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 2, Gedung B',
  },

  // Siti Rahmawati (kns-03)
  {
    id: 'slt-301',
    konselorId: 'kns-03',
    tanggal: '2026-12-03',
    jamMulai: '11:00',
    jamSelesai: '11:50',
    status: 'TERISI',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },
  {
    id: 'slt-302',
    konselorId: 'kns-03',
    tanggal: '2026-12-03',
    jamMulai: '15:00',
    jamSelesai: '15:50',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },
  {
    id: 'slt-303',
    konselorId: 'kns-03',
    tanggal: '2026-12-04',
    jamMulai: '10:00',
    jamSelesai: '10:50',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },
  {
    id: 'slt-304',
    konselorId: 'kns-03',
    tanggal: '2026-12-05',
    jamMulai: '14:00',
    jamSelesai: '14:50',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },

  // Bagus Hendrawan (kns-04)
  {
    id: 'slt-401',
    konselorId: 'kns-04',
    tanggal: '2026-12-04',
    jamMulai: '08:30',
    jamSelesai: '09:20',
    status: 'TERISI',
    lokasi: 'Ruang Konseling 3, Gedung B',
  },
  {
    id: 'slt-402',
    konselorId: 'kns-04',
    tanggal: '2026-12-04',
    jamMulai: '14:30',
    jamSelesai: '15:20',
    status: 'TERSEDIA',
    lokasi: 'Ruang Konseling 3, Gedung B',
  },
  {
    id: 'slt-403',
    konselorId: 'kns-04',
    tanggal: '2026-12-05',
    jamMulai: '10:30',
    jamSelesai: '11:20',
    status: 'TERSEDIA',
    lokasi: 'Sesi Daring (Ruang Privat CampusCare)',
  },
];

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];
const BULAN_SINGKAT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function formatTanggalLengkap(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  const hari = HARI_ID[dateObj.getDay()];
  const bulan = BULAN_ID[month - 1];
  return `${hari}, ${day} ${bulan} ${year}`;
}

export function formatTanggalSingkat(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  const hari = HARI_ID[dateObj.getDay()];
  const bulan = BULAN_SINGKAT_ID[month - 1];
  return `${hari}, ${day} ${bulan}`;
}

export function computeReminderDateLabel(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dt = String(d.getDate()).padStart(2, '0');
  return `${formatTanggalLengkap(`${y}-${m}-${dt}`)} pukul 08:00 WIB`;
}
