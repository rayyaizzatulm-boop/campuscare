import React, { useState } from 'react';
import { AlertTriangle, Calendar, Check, Clock, MapPin } from 'lucide-react';
import { Counselor, PracticeSlot } from '../types/counseling';
import { formatTanggalLengkap, formatTanggalSingkat } from '../data/mockCampusCare';
import { CounselorAvatar } from './Illustrations';

interface ScreenSlotUnavailableProps {
  conflictCounselor: Counselor;
  conflictSlot: PracticeSlot;
  counselors: Counselor[];
  updatedSlots: PracticeSlot[];
  onSelectReplacementSlot: (counselor: Counselor, slot: PracticeSlot) => void;
  onReturnToList: () => void;
}

export const ScreenSlotUnavailable: React.FC<ScreenSlotUnavailableProps> = ({
  conflictCounselor,
  conflictSlot,
  counselors,
  updatedSlots,
  onSelectReplacementSlot,
  onReturnToList,
}) => {
  const [replacementSlotId, setReplacementSlotId] = useState<string | null>(null);

  const availableSlots = updatedSlots.filter((s) => s.status === 'TERSEDIA');
  const selectedReplacement = availableSlots.find((s) => s.id === replacementSlotId);
  const selectedReplacementCounselor = selectedReplacement
    ? counselors.find((c) => c.id === selectedReplacement.konselorId)
    : undefined;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Warning Banner (A1) */}
      <div
        role="alert"
        className="rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-xl font-semibold text-[#78350F]">
              Maaf, jadwal yang Anda pilih sudah terisi.
            </h1>
            <p className="text-sm text-[#92400E] leading-relaxed">
              Sesi konseling belum disimpan karena jadwal{' '}
              <span className="font-semibold">{conflictCounselor.nama}</span> pada{' '}
              <span className="font-semibold">
                {formatTanggalLengkap(conflictSlot.tanggal)} ({conflictSlot.jamMulai} –{' '}
                {conflictSlot.jamSelesai} WIB)
              </span>{' '}
              baru saja terisi. Silakan pilih jadwal lain dari daftar terbaru di bawah ini.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (selectedReplacement && selectedReplacementCounselor) {
              onSelectReplacementSlot(selectedReplacementCounselor, selectedReplacement);
            } else {
              onReturnToList();
            }
          }}
          className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors whitespace-nowrap shrink-0 self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          Pilih Jadwal Lain
        </button>
      </div>

      {/* Updated List of Available Schedules */}
      <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              Daftar Jadwal Praktik Terbaru
            </h2>
            <p className="text-sm text-[#64748B]">
              Slot yang baru saja terisi telah diperbarui. Pilih salah satu slot tersedia berikut untuk melanjutkan konfirmasi.
            </p>
          </div>
          <span className="text-xs font-medium text-[#0F766E] tabular-nums shrink-0">
            {availableSlots.length} jadwal masih tersedia
          </span>
        </div>

        <div className="space-y-5">
          {counselors.map((counselor) => {
            const counselorSlots = updatedSlots
              .filter((s) => s.konselorId === counselor.id)
              .sort((a, b) =>
                a.tanggal === b.tanggal
                  ? a.jamMulai.localeCompare(b.jamMulai)
                  : a.tanggal.localeCompare(b.tanggal)
              );

            return (
              <div
                key={counselor.id}
                className="p-5 rounded-xl border border-slate-200/80 bg-[#F8FAFC]/60 space-y-4"
              >
                <div className="flex items-center gap-3.5">
                  <CounselorAvatar
                    inisial={counselor.inisial}
                    tone={counselor.avatarTone}
                    size="sm"
                  />
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-[#0F172A]">
                      {counselor.nama}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      {counselor.spesialisasi} · {counselor.modeLayanan}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {counselorSlots.map((slot) => {
                    const isAvailable = slot.status === 'TERSEDIA';
                    const isConflict = slot.id === conflictSlot.id;
                    const isSelected = replacementSlotId === slot.id && isAvailable;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setReplacementSlotId(slot.id)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors ${
                          isConflict
                            ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B] cursor-not-allowed'
                            : !isAvailable
                              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                              : isSelected
                                ? 'bg-[#0F766E] border-[#0F766E] text-white'
                                : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#0F766E]/60 hover:bg-[#F0FDFA]/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex items-center gap-1 font-medium tabular-nums">
                            <Calendar className="w-3 h-3 shrink-0" />
                            {formatTanggalSingkat(slot.tanggal)}
                          </span>
                          {isConflict ? (
                            <span className="font-semibold text-[11px]">Baru Terisi</span>
                          ) : !isAvailable ? (
                            <span className="text-[11px]">Terisi</span>
                          ) : isSelected ? (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <span className="text-[#0F766E] font-medium text-[11px]">
                              Tersedia
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 font-mono text-[12.5px] font-semibold tabular-nums">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span className={!isAvailable ? 'line-through' : ''}>
                            {slot.jamMulai} – {slot.jamSelesai} WIB
                          </span>
                        </div>
                        <div
                          className={`mt-0.5 flex items-center gap-1 text-[11px] truncate ${
                            isSelected ? 'text-teal-50' : 'text-[#64748B]'
                          }`}
                        >
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate">{slot.lokasi}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#475569]">
            {selectedReplacement && selectedReplacementCounselor ? (
              <span className="font-medium text-[#0F766E]">
                Jadwal pengganti dipilih: {selectedReplacementCounselor.nama} (
                {formatTanggalSingkat(selectedReplacement.tanggal)},{' '}
                {selectedReplacement.jamMulai} WIB)
              </span>
            ) : (
              'Pilih salah satu slot tersedia di atas atau kembali ke daftar utama konselor.'
            )}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onReturnToList}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-[#0F172A] hover:bg-slate-50 transition-colors"
            >
              Kembali ke Daftar Konselor
            </button>

            <button
              type="button"
              onClick={() => {
                if (selectedReplacement && selectedReplacementCounselor) {
                  onSelectReplacementSlot(selectedReplacementCounselor, selectedReplacement);
                } else {
                  onReturnToList();
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors whitespace-nowrap"
            >
              {selectedReplacement ? 'Lanjutkan dengan Jadwal Ini' : 'Pilih Jadwal Lain'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
