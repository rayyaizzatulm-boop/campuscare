export type SlotStatus = 'TERSEDIA' | 'TERISI' | 'NONAKTIF';

export type SessionStatus = 'Terjadwal';

export type SidebarNavId =
  | 'dashboard'
  | 'skrining'
  | 'jadwal'
  | 'riwayat'
  | 'artikel'
  | 'profil';

export type SchedulingScreenId = 'P001' | 'P002' | 'P003' | 'A1' | 'A3';

export interface StudentProfile {
  id: string;
  namaTampil: string;
  nim: string;
  programStudi: string;
  email: string;
  aliasAnonim: string;
}

export interface PracticeSlot {
  id: string;
  konselorId: string;
  tanggal: string; // YYYY-MM-DD
  jamMulai: string; // HH:mm
  jamSelesai: string; // HH:mm
  status: SlotStatus;
  lokasi: string;
}

export interface Counselor {
  id: string;
  nama: string;
  spesialisasi: string;
  deskripsiSingkat: string;
  avatarTone: 'teal' | 'blue' | 'slate' | 'sage';
  inisial: string;
  modeLayanan: 'Tatap Muka & Daring' | 'Tatap Muka' | 'Daring';
}

export interface Reminder {
  id: string;
  sesiId: string;
  waktuKirim: string;
  pesan: string;
}

export interface CounselingSession {
  id: string;
  mahasiswaId: string;
  konselorId: string;
  jadwalId: string;
  status: SessionStatus;
  anonim: boolean;
  alias?: string;
  dibuatPada: string;
  reminder: Reminder;
}
