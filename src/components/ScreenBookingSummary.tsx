import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Info,
  MapPin,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Counselor, PracticeSlot, StudentProfile } from '../types/counseling';
import { formatTanggalLengkap } from '../data/mockCampusCare';
import { CounselorAvatar } from './Illustrations';

interface ScreenBookingSummaryProps {
  counselor: Counselor;
  slot: PracticeSlot;
  student: StudentProfile;
  isAnonymous: boolean;
  onToggleAnonymous: (value: boolean) => void;
  simulateConflictA1: boolean;
  onToggleSimulateConflictA1: (value: boolean) => void;
  onConfirm: () => void;
  onBack: () => void;
}

export const ScreenBookingSummary: React.FC<ScreenBookingSummaryProps> = ({
  counselor,
  slot,
  student,
  isAnonymous,
  onToggleAnonymous,
  simulateConflictA1,
  onToggleSimulateConflictA1,
  onConfirm,
  onBack,
}) => {
  const [isChecking, setIsChecking] = useState(false);

  const handleConfirmClick = () => {
    setIsChecking(true);
    window.setTimeout(() => {
      setIsChecking(false);
      onConfirm();
    }, 320);
  };

  return (
    <div className="space-y-7 max-w-5xl">
      {/* Page Title & Step Indicator */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A] text-balance">
            Konfirmasi Jadwal Konseling
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
            Periksa kembali detail konselor, tanggal, dan waktu sesi Anda. Anda dapat mengaktifkan mode anonim sebelum melakukan konfirmasi.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#475569] shrink-0">
          <span>1. Pilih Konselor & Jadwal</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span className="font-semibold text-[#0F766E]">2. Konfirmasi</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span>3. Selesai</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Booking Summary & Anonymous Mode Option */}
        <div className="lg:col-span-7 space-y-6">
          {/* Booking Summary Card */}
          <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Ringkasan Pilihan Jadwal
            </h2>

            {/* Selected Counselor */}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <CounselorAvatar
                inisial={counselor.inisial}
                tone={counselor.avatarTone}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#64748B]">Konselor Terpilih</p>
                <p className="mt-0.5 font-display text-[16px] font-semibold text-[#0F172A]">
                  {counselor.nama}
                </p>
                <p className="mt-0.5 text-[13px] text-[#0F766E] font-medium">
                  {counselor.spesialisasi}
                </p>
              </div>
            </div>

            {/* Selected Date, Time, Location, Student Identity */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl border border-slate-200/80 bg-white">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                  Tanggal Praktik
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {formatTanggalLengkap(slot.tanggal)}
                </dd>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 bg-white">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                  Jam Praktik
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                  {slot.jamMulai} – {slot.jamSelesai} WIB
                </dd>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 bg-white">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E]" />
                  Lokasi / Format Sesi
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#0F172A]">
                  {slot.lokasi}
                </dd>
              </div>

              <div
                className={`p-4 rounded-xl border transition-colors ${
                  isAnonymous
                    ? 'border-[#99F6E4] bg-[#F0FDFA]'
                    : 'border-slate-200/80 bg-white'
                }`}
              >
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  {isAnonymous ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-[#0F766E]" />
                  )}
                  Identitas Mahasiswa di Sesi
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {isAnonymous
                    ? `${student.aliasAnonim} (Disamarkan)`
                    : `${student.namaTampil}`}
                </dd>
              </div>
            </dl>
          </section>

          {/* Anonymous Mode Toggle Section (P002 & A2) */}
          <section
            className={`rounded-2xl border p-6 transition-colors ${
              isAnonymous
                ? 'bg-[#F0FDFA] border-[#5EEAD4]'
                : 'bg-white border-slate-200/90'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isAnonymous
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#EBF4FB] text-[#1E3A8A]'
                  }`}
                >
                  {isAnonymous ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : (
                    <Shield className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      htmlFor="toggle-mode-anonim"
                      className="font-display text-[15px] font-semibold text-[#0F172A] cursor-pointer"
                    >
                      Mode Anonim
                    </label>
                    <span
                      className={`text-xs font-semibold ${
                        isAnonymous ? 'text-[#0F766E]' : 'text-[#64748B]'
                      }`}
                    >
                      · {isAnonymous ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#475569]">
                    Identitas Anda akan disamarkan dalam sesi konseling.
                  </p>
                </div>
              </div>

              {/* Accessible Switch Toggle */}
              <button
                id="toggle-mode-anonim"
                type="button"
                role="switch"
                aria-checked={isAnonymous}
                onClick={() => onToggleAnonymous(!isAnonymous)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isAnonymous ? 'bg-[#0F766E]' : 'bg-slate-300'
                }`}
              >
                <span className="sr-only">Aktifkan mode anonim</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                    isAnonymous ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* A2 Active Informational Banner */}
            {isAnonymous && (
              <div className="mt-4 pt-4 border-t border-[#99F6E4] flex items-start gap-3 text-sm text-[#115E59]">
                <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#0F766E]" />
                <div className="space-y-1 leading-relaxed">
                  <p className="font-semibold text-[#0F766E]">
                    Mode Anonim Aktif · Alias Anda: {student.aliasAnonim}
                  </p>
                  <p className="text-[13.5px]">
                    Nama lengkap, NIM, dan program studi Anda tidak akan ditampilkan kepada konselor. Konselor hanya melihat alias{' '}
                    <span className="font-mono font-semibold">{student.aliasAnonim}</span>{' '}
                    selama sesi konseling berlangsung, sementara jadwal dan pengingat tetap tersimpan aman di riwayat akun Anda.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Action & Confirmation Panel */}
        <aside className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Konfirmasi Penjadwalan
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
              Setelah Anda menekan tombol konfirmasi, sistem akan memeriksa ketersediaan slot secara langsung dan menjadwalkan pengingat otomatis H-1 pukul 08:00 WIB.
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#64748B]">Status Awal Sesi</span>
              <span className="font-semibold text-[#0F172A]">Terjadwal</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#64748B]">Mode Privasi</span>
              <span
                className={`font-semibold ${
                  isAnonymous ? 'text-[#0F766E]' : 'text-[#0F172A]'
                }`}
              >
                {isAnonymous ? `Anonim (${student.aliasAnonim})` : 'Identitas Standar'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#64748B]">Pengingat Otomatis</span>
              <span className="font-medium text-[#0F172A]">H-1 · 08:00 WIB</span>
            </div>
          </div>

          {/* Optional simulation checkbox for A1 verification */}
          <div className="pt-3 border-t border-slate-100">
            <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={simulateConflictA1}
                onChange={(e) => onToggleSimulateConflictA1(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
              />
              <span>
                Simulasikan jadwal baru saja terisi mahasiswa lain saat konfirmasi (Uji Alur Alternatif A1)
              </span>
            </label>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="button"
              disabled={isChecking}
              onClick={handleConfirmClick}
              className="w-full py-3 px-5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] disabled:opacity-70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              {isChecking ? 'Memeriksa Ketersediaan Jadwal...' : 'Konfirmasi Penjadwalan'}
            </button>

            <button
              type="button"
              disabled={isChecking}
              onClick={onBack}
              className="w-full py-2.5 px-5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
