import React from 'react';
import {
  BellRing,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  CounselingSession,
  Counselor,
  PracticeSlot,
  SidebarNavId,
  StudentProfile,
} from '../types/counseling';
import { computeReminderDateLabel, formatTanggalLengkap } from '../data/mockCampusCare';
import { CounselorAvatar } from './Illustrations';

interface SecondaryViewsProps {
  activeNav: Exclude<SidebarNavId, 'jadwal'>;
  student: StudentProfile;
  isAnonymousActive: boolean;
  sessions: CounselingSession[];
  counselors: Counselor[];
  slots: PracticeSlot[];
  onGoToScheduling: () => void;
}

export const SecondaryViews: React.FC<SecondaryViewsProps> = ({
  activeNav,
  student,
  isAnonymousActive,
  sessions,
  counselors,
  slots,
  onGoToScheduling,
}) => {
  if (activeNav === 'dashboard') {
    const latestSession = sessions[0];
    const latestCounselor = latestSession
      ? counselors.find((c) => c.id === latestSession.konselorId)
      : undefined;
    const latestSlot = latestSession
      ? slots.find((s) => s.id === latestSession.jadwalId)
      : undefined;

    return (
      <div className="space-y-7 max-w-5xl">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
            Selamat datang, {isAnonymousActive ? student.aliasAnonim : student.namaTampil}
          </h1>
          <p className="mt-2 text-[15px] text-[#475569]">
            Ruang dukungan kesehatan mental mahasiswa CampusCare. Kelola penjadwalan konseling Anda dengan aman dan terjaga privasinya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Sesi Konseling Mendatang
              </h2>
              {latestSession && latestCounselor && latestSlot ? (
                <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CounselorAvatar
                        inisial={latestCounselor.inisial}
                        tone={latestCounselor.avatarTone}
                        size="sm"
                      />
                      <div>
                        <p className="font-display text-sm font-semibold text-[#0F172A]">
                          {latestCounselor.nama}
                        </p>
                        <p className="text-xs text-[#475569]">
                          {latestCounselor.spesialisasi}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Terjadwal
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569] tabular-nums">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                      {formatTanggalLengkap(latestSlot.tanggal)}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                      {latestSlot.jamMulai} – {latestSlot.jamSelesai} WIB
                    </span>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                  Anda belum memiliki sesi konseling terjadwal. Silakan pilih konselor dan jadwal praktik yang sesuai dengan waktu luang Anda.
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={onGoToScheduling}
                className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors inline-flex items-center gap-2"
              >
                <CalendarClock className="w-4 h-4" />
                <span>Jadwalkan Sesi Konseling</span>
              </button>
            </div>
          </section>

          <section className="lg:col-span-5 bg-[#EBF4FB] border border-[#CFE3F5] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#CFE3F5] flex items-center justify-center text-[#0F766E]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Privasi & Mode Anonim
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              Anda dapat memilih mode anonim saat mengonfirmasi penjadwalan konseling sehingga identitas asli Anda disamarkan menggunakan alias di hadapan konselor.
            </p>
          </section>
        </div>
      </div>
    );
  }

  if (activeNav === 'riwayat') {
    return (
      <div className="space-y-7 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
              Riwayat Konseling
            </h1>
            <p className="mt-2 text-[15px] text-[#475569]">
              Daftar sesi konseling yang telah Anda jadwalkan beserta status pengingat otomatis.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToScheduling}
            className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors whitespace-nowrap shrink-0"
          >
            Jadwalkan Sesi Baru
          </button>
        </div>

        {sessions.length === 0 ? (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#0F172A]">
              Belum ada sesi konseling terjadwal.
            </p>
            <p className="text-sm text-[#64748B] max-w-md mx-auto">
              Sesi yang Anda jadwalkan melalui menu Jadwal Konseling akan tampil di sini dengan status Terjadwal.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onGoToScheduling}
                className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors"
              >
                Buka Jadwal Konseling
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((sesi) => {
              const counselor = counselors.find((c) => c.id === sesi.konselorId);
              const slot = slots.find((s) => s.id === sesi.jadwalId);
              if (!counselor || !slot) return null;

              return (
                <article
                  key={sesi.id}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <CounselorAvatar
                        inisial={counselor.inisial}
                        tone={counselor.avatarTone}
                        size="md"
                      />
                      <div>
                        <h2 className="font-display text-base font-semibold text-[#0F172A]">
                          {counselor.nama}
                        </h2>
                        <p className="text-xs text-[#475569]">{counselor.spesialisasi}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-semibold self-start sm:self-center">
                      <CheckCircle2 className="w-4 h-4" />
                      {sesi.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs text-[#475569]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>{formatTanggalLengkap(slot.tanggal)}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono tabular-nums">
                      <Clock className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>
                        {slot.jamMulai} – {slot.jamSelesai} WIB
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span className="truncate">{slot.lokasi}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-[#0F172A]">
                      {sesi.anonim ? (
                        <>
                          <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
                          Mode Anonim Aktif ({sesi.alias})
                        </>
                      ) : (
                        <>
                          <User className="w-4 h-4 text-[#64748B]" />
                          Identitas Mahasiswa Standar
                        </>
                      )}
                    </span>

                    <span className="flex items-center gap-1.5 text-[#1D4ED8]">
                      <BellRing className="w-3.5 h-3.5" />
                      Pengingat: {computeReminderDateLabel(slot.tanggal)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const labelMap: Record<'skrining' | 'artikel' | 'profil', { title: string; desc: string }> = {
    skrining: {
      title: 'Skrining Mandiri',
      desc: 'Fokus tampilan prototipe saat ini adalah skenario penjadwalan sesi konseling (FR-04). Anda dapat langsung melanjutkan untuk memilih konselor dan jadwal praktik.',
    },
    artikel: {
      title: 'Artikel Edukasi',
      desc: 'Fokus tampilan prototipe saat ini adalah skenario penjadwalan sesi konseling (FR-04). Silakan kembali ke menu Jadwal Konseling untuk menjadwalkan sesi.',
    },
    profil: {
      title: 'Profil Mahasiswa',
      desc: `Akun aktif: ${student.namaTampil} (${student.nim} · ${student.programStudi}). Pengaturan mode anonim per sesi tersedia saat konfirmasi penjadwalan konseling.`,
    },
  };

  const info = labelMap[activeNav];

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
          {info.title}
        </h1>
      </div>

      <section className="bg-white border border-slate-200/90 rounded-2xl p-8 space-y-4">
        <p className="text-[15px] leading-relaxed text-[#475569]">{info.desc}</p>
        <button
          type="button"
          onClick={onGoToScheduling}
          className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors inline-flex items-center gap-2"
        >
          <CalendarClock className="w-4 h-4" />
          <span>Buka Jadwal Konseling</span>
        </button>
      </section>
    </div>
  );
};
