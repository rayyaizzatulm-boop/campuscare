import React from 'react';
import { EmptyScheduleIllustration } from './Illustrations';

interface ScreenEmptyScheduleProps {
  onBackToDashboard: () => void;
}

export const ScreenEmptySchedule: React.FC<ScreenEmptyScheduleProps> = ({
  onBackToDashboard,
}) => {
  return (
    <div className="space-y-7 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
          Jadwalkan Sesi Konseling
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
          Lihat daftar konselor dan jadwal praktik yang tersedia untuk sesi konseling Anda.
        </p>
      </div>

      <section className="bg-white border border-slate-200/90 rounded-2xl px-6 py-14 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <EmptyScheduleIllustration />
          <h2 className="font-display text-xl font-semibold text-[#0F172A] pt-2">
            Belum ada jadwal praktik yang tersedia.
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Saat ini seluruh jadwal praktik konselor sedang terisi atau belum dibuka kembali. Anda belum dapat melanjutkan pemesanan sesi hingga jadwal baru tersedia.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="px-6 py-3 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#0D655E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              Kembali ke Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
