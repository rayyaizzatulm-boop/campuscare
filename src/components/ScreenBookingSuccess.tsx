import React from 'react';
import { BellRing, Calendar, CheckCircle2, Clock, MapPin, ShieldCheck, User } from 'lucide-react';
import { CounselingSession, Counselor, PracticeSlot } from '../types/counseling';
import { computeReminderDateLabel, formatTanggalLengkap } from '../data/mockCampusCare';
import { CounselorAvatar, SuccessIllustration } from './Illustrations';

interface ScreenBookingSuccessProps {
  session: CounselingSession;
  counselor: Counselor;
  slot: PracticeSlot;
  onViewHistory: () => void;
  onBackToDashboard: () => void;
}

export const ScreenBookingSuccess: React.FC<ScreenBookingSuccessProps> = ({
  session,
  counselor,
  slot,
  onViewHistory,
  onBackToDashboard,
}) => {
  return (
    <div className="max-w-3xl mx-auto py-2 space-y-6">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 text-xs text-[#475569]">
        <span>1. Pilih Konselor & Jadwal</span>
        <span className="text-slate-300" aria-hidden="true">/</span>
        <span>2. Konfirmasi</span>
        <span className="text-slate-300" aria-hidden="true">/</span>
        <span className="font-semibold text-[#0F766E]">3. Selesai</span>
      </div>

      {/* Main Confirmation Card */}
      <section className="bg-white border border-slate-200/90 rounded-2xl p-8 sm:p-10">
        <div className="text-center space-y-3">
          <SuccessIllustration />
          <div className="pt-2">
            <h1 className="font-display text-2xl sm:text-[28px] font-semibold text-[#0F172A]">
              Penjadwalan Berhasil!
            </h1>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Sesi konseling Anda berhasil dijadwalkan.
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-8 border-t border-slate-100 pt-7 space-y-5">
          {/* Counselor & Status Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
            <div className="flex items-center gap-3.5 min-w-0">
              <CounselorAvatar
                inisial={counselor.inisial}
                tone={counselor.avatarTone}
                size="md"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#64748B]">Konselor</p>
                <p className="font-display text-[15.5px] font-semibold text-[#0F172A] truncate">
                  {counselor.nama}
                </p>
                <p className="text-xs text-[#475569] truncate">
                  {counselor.spesialisasi}
                </p>
              </div>
            </div>

            {/* Required Status Badge: "Terjadwal" */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-semibold shrink-0 self-start sm:self-center">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Terjadwal</span>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200/80">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                Tanggal Konseling
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                {formatTanggalLengkap(slot.tanggal)}
              </dd>
            </div>

            <div className="p-4 rounded-xl border border-slate-200/80">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                Jam Konseling
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                {slot.jamMulai} – {slot.jamSelesai} WIB
              </dd>
            </div>

            <div className="p-4 rounded-xl border border-slate-200/80">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                <MapPin className="w-3.5 h-3.5 text-[#0F766E]" />
                Lokasi / Format
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#0F172A]">
                {slot.lokasi}
              </dd>
            </div>

            <div
              className={`p-4 rounded-xl border ${
                session.anonim
                  ? 'border-[#99F6E4] bg-[#F0FDFA]'
                  : 'border-slate-200/80'
              }`}
            >
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                {session.anonim ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                ) : (
                  <User className="w-3.5 h-3.5 text-[#0F766E]" />
                )}
                Status Mode Anonim
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                {session.anonim
                  ? `Aktif · Alias ${session.alias}`
                  : 'Nonaktif (Identitas Mahasiswa Terlihat)'}
              </dd>
            </div>
          </dl>

          {/* Reminder Banner */}
          <div className="p-4 rounded-xl bg-[#EBF4FB] border border-[#CFE3F5] flex items-start gap-3">
            <BellRing className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-[#0F172A]">
                Pengingat otomatis telah dijadwalkan.
              </p>
              <p className="mt-0.5 text-[13px] text-[#475569]">
                Notifikasi pengingat akan dikirim pada{' '}
                <span className="font-medium text-[#0F172A]">
                  {computeReminderDateLabel(slot.tanggal)}
                </span>{' '}
                (hanya memuat informasi jadwal untuk menjaga privasi Anda).
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onViewHistory}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            Lihat Riwayat Konseling
          </button>

          <button
            type="button"
            onClick={onBackToDashboard}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </section>
    </div>
  );
};
