import React from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  CalendarClock,
  History,
  BookOpen,
  UserCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SidebarNavId, StudentProfile } from '../types/counseling';
import { CampusCareLogo } from './Illustrations';

interface SidebarProps {
  activeNav: SidebarNavId;
  onSelectNav: (nav: SidebarNavId) => void;
  student: StudentProfile;
  isAnonymousActive: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: SidebarNavId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'skrining', label: 'Skrining Mandiri', icon: ClipboardCheck },
  { id: 'jadwal', label: 'Jadwal Konseling', icon: CalendarClock },
  { id: 'riwayat', label: 'Riwayat Konseling', icon: History },
  { id: 'artikel', label: 'Artikel Edukasi', icon: BookOpen },
  { id: 'profil', label: 'Profil', icon: UserCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  student,
  isAnonymousActive,
  mobileOpen,
  onCloseMobile,
}) => {
  const sidebarBody = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 w-[264px]">
      {/* Brand Lockup */}
      <div className="flex items-center justify-between px-6 h-[72px] border-b border-slate-100 shrink-0">
        <button
          type="button"
          onClick={() => {
            onSelectNav('jadwal');
            onCloseMobile();
          }}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] rounded-lg"
        >
          <CampusCareLogo className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <span className="block font-display text-[17px] font-semibold tracking-tight text-[#0F172A] leading-tight whitespace-nowrap">
              CampusCare
            </span>
            <span className="block text-[11px] text-[#64748B] leading-tight whitespace-nowrap">
              Layanan Konseling
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Tutup menu navigasi"
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Navigasi utama mahasiswa" className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNav(item.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                isActive
                  ? 'bg-[#EBF4FB] text-[#0F766E] font-semibold'
                  : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  isActive ? 'text-[#0F766E]' : 'text-[#64748B]'
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Student Profile Section */}
      <div className="p-4 border-t border-slate-100 shrink-0">
        <div
          className={`rounded-xl p-3.5 border transition-colors ${
            isAnonymousActive
              ? 'bg-[#F0FDFA] border-[#99F6E4]'
              : 'bg-[#F8FAFC] border-slate-200/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                isAnonymousActive
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#EBF4FB] text-[#1E3A8A] border border-[#CFE3F5]'
              }`}
              aria-hidden="true"
            >
              {isAnonymousActive ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                'NP'
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#0F172A] truncate">
                {isAnonymousActive ? student.aliasAnonim : student.namaTampil}
              </p>
              <p className="text-[12px] text-[#64748B] truncate tabular-nums">
                {isAnonymousActive
                  ? 'Mode Anonim Aktif'
                  : `${student.nim} · ${student.programStudi}`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block shrink-0">{sidebarBody}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full">{sidebarBody}</aside>
        </div>
      )}
    </>
  );
};
