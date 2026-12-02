import React, { useMemo, useState } from 'react';
import { Calendar, Check, Clock, MapPin, Search } from 'lucide-react';
import { Counselor, PracticeSlot } from '../types/counseling';
import { formatTanggalSingkat } from '../data/mockCampusCare';
import { CounselorAvatar } from './Illustrations';

interface ScreenCounselorListProps {
  counselors: Counselor[];
  slots: PracticeSlot[];
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
  onProceedToSummary: (counselor: Counselor, slot: PracticeSlot) => void;
}

export const ScreenCounselorList: React.FC<ScreenCounselorListProps> = ({
  counselors,
  slots,
  selectedSlotId,
  onSelectSlot,
  onProceedToSummary,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<string>('ALL');
  const [activeDateByCounselor, setActiveDateByCounselor] = useState<Record<string, string>>({});
  const [promptCounselorId, setPromptCounselorId] = useState<string | null>(null);

  const uniqueDates = useMemo(() => {
    const dates = Array.from(new Set(slots.map((s) => s.tanggal))).sort();
    return dates;
  }, [slots]);

  const filteredCounselors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return counselors.filter((c) => {
      const matchesQuery =
        !q ||
        c.nama.toLowerCase().includes(q) ||
        c.spesialisasi.toLowerCase().includes(q);
      if (!matchesQuery) return false;

      if (dateFilter === 'ALL') return true;
      return slots.some((s) => s.konselorId === c.id && s.tanggal === dateFilter);
    });
  }, [counselors, slots, searchQuery, dateFilter]);

  return (
    <div className="space-y-7">
      {/* Page Title & Intro */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A] text-balance">
            Jadwalkan Sesi Konseling
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
            Pilih konselor dan jadwal praktik yang tersedia untuk membuat sesi konseling secara aman. Identitas Anda dapat disamarkan pada tahap konfirmasi.
          </p>
        </div>

        {/* Step progress indicator */}
        <div className="flex items-center gap-2 text-xs text-[#475569] shrink-0">
          <span className="font-semibold text-[#0F766E]">1. Pilih Konselor & Jadwal</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span>2. Konfirmasi</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span>3. Selesai</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama konselor atau bidang pendampingan..."
            aria-label="Cari konselor"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 focus:border-[#0F766E]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setDateFilter('ALL')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              dateFilter === 'ALL'
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] hover:bg-slate-200/70'
            }`}
          >
            Semua Tanggal
          </button>
          {uniqueDates.map((dateStr) => (
            <button
              key={dateStr}
              type="button"
              onClick={() => setDateFilter(dateStr)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                dateFilter === dateStr
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] hover:bg-slate-200/70'
              }`}
            >
              {formatTanggalSingkat(dateStr)}
            </button>
          ))}
        </div>
      </div>

      {/* Counselor Cards Grid */}
      {filteredCounselors.length === 0 ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-[#0F172A]">
            Tidak ada konselor yang sesuai dengan pencarian Anda.
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Coba ubah kata kunci pencarian atau pilih filter semua tanggal.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setDateFilter('ALL');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] rounded-xl hover:bg-[#CCFBF1]/60 transition-colors"
          >
            Tampilkan Semua Konselor
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {filteredCounselors.map((counselor) => {
            const counselorSlots = slots.filter((s) => s.konselorId === counselor.id);
            const counselorDates = Array.from(
              new Set(counselorSlots.map((s) => s.tanggal))
            ).sort();

            const selectedDateForCard =
              dateFilter !== 'ALL' && counselorDates.includes(dateFilter)
                ? dateFilter
                : activeDateByCounselor[counselor.id] &&
                    counselorDates.includes(activeDateByCounselor[counselor.id])
                  ? activeDateByCounselor[counselor.id]
                  : counselorDates[0];

            const slotsOnDate = counselorSlots
              .filter((s) => s.tanggal === selectedDateForCard)
              .sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));

            const availableCountTotal = counselorSlots.filter(
              (s) => s.status === 'TERSEDIA'
            ).length;

            const chosenSlotOnThisCard = counselorSlots.find(
              (s) => s.id === selectedSlotId && s.status === 'TERSEDIA'
            );

            return (
              <article
                key={counselor.id}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                  chosenSlotOnThisCard
                    ? 'border-[#0F766E] ring-1 ring-[#0F766E]/20'
                    : 'border-slate-200/90'
                }`}
              >
                <div>
                  {/* Counselor Header */}
                  <div className="flex items-start gap-4">
                    <CounselorAvatar
                      inisial={counselor.inisial}
                      tone={counselor.avatarTone}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-[17px] font-semibold text-[#0F172A] leading-snug">
                        {counselor.nama}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-[#475569]">
                        <span className="font-medium text-[#0F766E]">
                          {counselor.spesialisasi}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span>{counselor.modeLayanan}</span>
                      </div>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569]">
                        {counselor.deskripsiSingkat}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-5 border-t border-slate-100" />

                  {/* Date Selector Tabs */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                      <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>Tanggal Praktik</span>
                    </div>
                    <span className="text-xs text-[#64748B] tabular-nums">
                      {availableCountTotal} slot tersedia
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {counselorDates.map((d) => {
                      const hasAvailable = counselorSlots.some(
                        (s) => s.tanggal === d && s.status === 'TERSEDIA'
                      );
                      const isDateActive = d === selectedDateForCard;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setActiveDateByCounselor((prev) => ({
                              ...prev,
                              [counselor.id]: d,
                            }));
                            setPromptCounselorId(null);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors tabular-nums whitespace-nowrap ${
                            isDateActive
                              ? 'bg-[#EBF4FB] border-[#93C5FD] text-[#1E3A8A] font-semibold'
                              : hasAvailable
                                ? 'bg-white border-slate-200 text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                                : 'bg-slate-50 border-slate-200/70 text-[#94A3B8]'
                          }`}
                        >
                          {formatTanggalSingkat(d)}
                        </button>
                      );
                    })}
                  </div>

                  {/* Time Slots */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="flex items-center gap-1.5 font-medium text-[#334155]">
                        <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                        Pilih Jam Praktik
                      </span>
                      <span>Tersedia / Terisi</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {slotsOnDate.map((slot) => {
                        const isAvailable = slot.status === 'TERSEDIA';
                        const isSelected = selectedSlotId === slot.id && isAvailable;

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => {
                              onSelectSlot(slot.id);
                              setPromptCounselorId(null);
                            }}
                            aria-pressed={isSelected}
                            className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors flex flex-col gap-1 ${
                              !isAvailable
                                ? 'bg-slate-100/80 border-slate-200/80 text-slate-400 cursor-not-allowed'
                                : isSelected
                                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                                  : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#0F766E]/60 hover:bg-[#F0FDFA]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 w-full">
                              <span
                                className={`font-mono text-[13px] font-semibold tabular-nums ${
                                  !isAvailable ? 'line-through text-slate-400' : ''
                                }`}
                              >
                                {slot.jamMulai} – {slot.jamSelesai} WIB
                              </span>
                              {isSelected ? (
                                <Check className="w-4 h-4 text-white shrink-0" />
                              ) : !isAvailable ? (
                                <span className="text-[11px] font-medium text-slate-500 shrink-0">
                                  Terisi
                                </span>
                              ) : (
                                <span className="text-[11px] font-medium text-[#0F766E] shrink-0">
                                  Tersedia
                                </span>
                              )}
                            </div>
                            <span
                              className={`text-[11.5px] flex items-center gap-1 truncate ${
                                isSelected
                                  ? 'text-teal-50'
                                  : !isAvailable
                                    ? 'text-slate-400'
                                    : 'text-[#64748B]'
                              }`}
                            >
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate">{slot.lokasi}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs min-h-[20px]">
                    {chosenSlotOnThisCard ? (
                      <span className="font-medium text-[#0F766E] tabular-nums">
                        Dipilih: {formatTanggalSingkat(chosenSlotOnThisCard.tanggal)} ·{' '}
                        {chosenSlotOnThisCard.jamMulai} – {chosenSlotOnThisCard.jamSelesai} WIB
                      </span>
                    ) : promptCounselorId === counselor.id ? (
                      <span className="font-medium text-[#B45309]">
                        Silakan klik salah satu jam praktik yang tersedia di atas.
                      </span>
                    ) : (
                      <span className="text-[#64748B]">
                        Pilih satu jam praktik yang tersedia untuk melanjutkan.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (chosenSlotOnThisCard) {
                        onProceedToSummary(counselor, chosenSlotOnThisCard);
                      } else {
                        setPromptCounselorId(counselor.id);
                      }
                    }}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      chosenSlotOnThisCard
                        ? 'bg-[#0F766E] text-white hover:bg-[#0D655E]'
                        : 'bg-[#EBF4FB] text-[#0F172A] border border-[#CFE3F5] hover:bg-[#DCEBFA]'
                    }`}
                  >
                    Pilih Jadwal
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
