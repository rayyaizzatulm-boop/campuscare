import React from 'react';
import { Menu, ShieldCheck } from 'lucide-react';
import { SchedulingScreenId, SidebarNavId, StudentProfile } from '../types/counseling';

interface TopHeaderProps {
  activeNav: SidebarNavId;
  screenId: SchedulingScreenId;
  isAnonymousActive: boolean;
  student: StudentProfile;
  onOpenMobileMenu: () => void;
}

const NAV_TITLES: Record<SidebarNavId, string> = {
  dashboard: 'Dashboard Mahasiswa',
  skrining: 'Skrining Mandiri',
  jadwal: 'Jadwal Konseling',
  riwayat: 'Riwayat Konseling',
  artikel: 'Artikel Edukasi',
  profil: 'Profil Mahasiswa',
};

const SCREEN_SUBTITLES: Record<SchedulingScreenId, string> = {
  P001: 'Daftar Konselor & Jadwal Praktik',
  P002: 'Konfirmasi Jadwal Konseling',
  P003: 'Penjadwalan Berhasil',
  A1: 'Jadwal Sudah Tidak Tersedia',
  A3: 'Jadwal Praktik Kosong',
};

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeNav,
  screenId,
  isAnonymousActive,
  student,
  onOpenMobileMenu,
}) => {
  return (
    <header className="h-[72px] bg-white border-b border-slate-200/80 px-5 sm:px-8 flex items-center justify-between gap-6 shrink-0">
      {/* Left: Mobile menu button + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
          <span className="font-medium text-[#64748B] whitespace-nowrap shrink-0">
            CampusCare
          </span>
          <span className="text-slate-300 shrink-0" aria-hidden="true">
            /
          </span>
          <span className="font-semibold text-[#0F172A] whitespace-nowrap shrink-0">
            {NAV_TITLES[activeNav]}
          </span>
          {activeNav === 'jadwal' && (
            <>
              <span className="hidden sm:inline text-slate-300 shrink-0" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline text-[#475569] truncate">
                {SCREEN_SUBTITLES[screenId]}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right: Anonymous status indicator (only when active) & student account */}
      <div className="flex items-center gap-4 shrink-0">
        {isAnonymousActive && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-xs font-medium whitespace-nowrap shrink-0">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Mode Anonim Aktif · {student.aliasAnonim}</span>
          </div>
        )}

        <div className="flex items-center gap-2.5 text-right whitespace-nowrap shrink-0">
          <div className="hidden sm:block">
            <p className="text-[13px] font-semibold text-[#0F172A] leading-tight">
              {isAnonymousActive ? student.aliasAnonim : student.namaTampil}
            </p>
            <p className="text-[11px] text-[#64748B] leading-tight">
              Mahasiswa
            </p>
          </div>
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
              isAnonymousActive
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#EBF4FB] text-[#1E3A8A] border border-[#CFE3F5]'
            }`}
            aria-hidden="true"
          >
            {isAnonymousActive ? <ShieldCheck className="w-4 h-4" /> : 'NP'}
          </div>
        </div>
      </div>
    </header>
  );
};
