import { useMemo, useState } from 'react';
import {
  CounselingSession,
  Counselor,
  PracticeSlot,
  SchedulingScreenId,
  SidebarNavId,
} from './types/counseling';
import {
  computeReminderDateLabel,
  INITIAL_COUNSELORS,
  INITIAL_SLOTS,
  STUDENT_PROFILE,
} from './data/mockCampusCare';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { ScreenCounselorList } from './components/ScreenCounselorList';
import { ScreenBookingSummary } from './components/ScreenBookingSummary';
import { ScreenBookingSuccess } from './components/ScreenBookingSuccess';
import { ScreenSlotUnavailable } from './components/ScreenSlotUnavailable';
import { ScreenEmptySchedule } from './components/ScreenEmptySchedule';
import { SecondaryViews } from './components/SecondaryViews';

type PreviewPreset = 'P001' | 'P002' | 'A2' | 'A1' | 'P003' | 'A3';

export default function App() {
  const [activeNav, setActiveNav] = useState<SidebarNavId>('jadwal');
  const [screenId, setScreenId] = useState<SchedulingScreenId>('P001');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [counselors] = useState<Counselor[]>(INITIAL_COUNSELORS);
  const [slots, setSlots] = useState<PracticeSlot[]>(INITIAL_SLOTS);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [simulateConflictA1, setSimulateConflictA1] = useState<boolean>(false);

  const [sessions, setSessions] = useState<CounselingSession[]>([]);
  const [latestSessionId, setLatestSessionId] = useState<string | null>(null);
  const [conflictRef, setConflictRef] = useState<{
    counselorId: string;
    slotId: string;
  } | null>(null);

  const hasAnyAvailableSlot = useMemo(
    () => slots.some((s) => s.status === 'TERSEDIA'),
    [slots]
  );

  const selectedSlot = useMemo(
    () => slots.find((s) => s.id === selectedSlotId) ?? null,
    [slots, selectedSlotId]
  );

  const selectedCounselor = useMemo(
    () =>
      selectedSlot
        ? counselors.find((c) => c.id === selectedSlot.konselorId) ?? null
        : null,
    [counselors, selectedSlot]
  );

  const latestSession = useMemo(
    () => sessions.find((s) => s.id === latestSessionId) ?? sessions[0] ?? null,
    [sessions, latestSessionId]
  );

  const activePreset: PreviewPreset | null = useMemo(() => {
    if (activeNav !== 'jadwal') return null;
    if (screenId === 'P002') return isAnonymous ? 'A2' : 'P002';
    return screenId;
  }, [activeNav, screenId, isAnonymous]);

  // Step 3 -> Step 4: Proceed from P001 to P002
  const handleProceedToSummary = (_counselor: Counselor, slot: PracticeSlot) => {
    setSelectedSlotId(slot.id);
    setScreenId('P002');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 5 -> Step 6 -> Step 7 (or A1): Confirm scheduling
  const handleConfirmBooking = () => {
    if (!selectedSlot || !selectedCounselor) return;

    const currentSlot = slots.find((s) => s.id === selectedSlot.id);
    const isTaken = !currentSlot || currentSlot.status !== 'TERSEDIA' || simulateConflictA1;

    if (isTaken) {
      // A1: Mark the conflicted slot as TERISI, do NOT save session
      setSlots((prev) =>
        prev.map((s) =>
          s.id === selectedSlot.id ? { ...s, status: 'TERISI' } : s
        )
      );
      setConflictRef({
        counselorId: selectedCounselor.id,
        slotId: selectedSlot.id,
      });
      setSelectedSlotId(null);
      setSimulateConflictA1(false);
      setScreenId('A1');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Step 7: Save session as Terjadwal, mark slot as TERISI, schedule reminder
    const sessionId = `sesi-${Date.now()}`;
    const newSession: CounselingSession = {
      id: sessionId,
      mahasiswaId: STUDENT_PROFILE.id,
      konselorId: selectedCounselor.id,
      jadwalId: selectedSlot.id,
      status: 'Terjadwal',
      anonim: isAnonymous,
      alias: isAnonymous ? STUDENT_PROFILE.aliasAnonim : undefined,
      dibuatPada: new Date().toISOString(),
      reminder: {
        id: `rem-${Date.now()}`,
        sesiId: sessionId,
        waktuKirim: computeReminderDateLabel(selectedSlot.tanggal),
        pesan: `Pengingat sesi konseling pada ${selectedSlot.tanggal} pukul ${selectedSlot.jamMulai} WIB.`,
      },
    };

    setSlots((prev) =>
      prev.map((s) =>
        s.id === selectedSlot.id ? { ...s, status: 'TERISI' } : s
      )
    );
    setSessions((prev) => [newSession, ...prev]);
    setLatestSessionId(sessionId);
    setScreenId('P003');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // A1 -> Select replacement slot and continue to P002
  const handleSelectReplacementFromA1 = (counselor: Counselor, slot: PracticeSlot) => {
    setSelectedSlotId(slot.id);
    setConflictRef(null);
    setScreenId('P002');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void counselor;
  };

  // Quick Scenario Switcher for evaluating P001, P002, A2, A1, P003, A3
  const handleSwitchPreset = (preset: PreviewPreset) => {
    setActiveNav('jadwal');
    setSimulateConflictA1(false);

    if (preset === 'P001') {
      const freshSlots =
        slots.some((s) => s.status === 'TERSEDIA') ? slots : INITIAL_SLOTS;
      setSlots(freshSlots);
      setScreenId('P001');
      return;
    }

    if (preset === 'A3') {
      setSelectedSlotId(null);
      setScreenId('A3');
      return;
    }

    // Ensure there is at least one available slot for P002/A2/A1/P003
    let workingSlots = slots;
    if (!workingSlots.some((s) => s.status === 'TERSEDIA')) {
      workingSlots = INITIAL_SLOTS;
      setSlots(INITIAL_SLOTS);
    }

    const availableSlot =
      (selectedSlotId
        ? workingSlots.find((s) => s.id === selectedSlotId && s.status === 'TERSEDIA')
        : null) ?? workingSlots.find((s) => s.status === 'TERSEDIA')!;

    if (preset === 'P002') {
      setSelectedSlotId(availableSlot.id);
      setIsAnonymous(false);
      setScreenId('P002');
      return;
    }

    if (preset === 'A2') {
      setSelectedSlotId(availableSlot.id);
      setIsAnonymous(true);
      setScreenId('P002');
      return;
    }

    if (preset === 'A1') {
      const targetSlot = availableSlot;
      setSlots((prev) =>
        prev.map((s) => (s.id === targetSlot.id ? { ...s, status: 'TERISI' } : s))
      );
      setConflictRef({
        counselorId: targetSlot.konselorId,
        slotId: targetSlot.id,
      });
      setSelectedSlotId(null);
      setScreenId('A1');
      return;
    }

    if (preset === 'P003') {
      if (latestSession) {
        setScreenId('P003');
        return;
      }
      const targetSlot = availableSlot;
      const demoSessionId = `sesi-demo-${Date.now()}`;
      const demoSession: CounselingSession = {
        id: demoSessionId,
        mahasiswaId: STUDENT_PROFILE.id,
        konselorId: targetSlot.konselorId,
        jadwalId: targetSlot.id,
        status: 'Terjadwal',
        anonim: isAnonymous,
        alias: isAnonymous ? STUDENT_PROFILE.aliasAnonim : undefined,
        dibuatPada: new Date().toISOString(),
        reminder: {
          id: `rem-demo-${Date.now()}`,
          sesiId: demoSessionId,
          waktuKirim: computeReminderDateLabel(targetSlot.tanggal),
          pesan: `Pengingat sesi konseling pada ${targetSlot.tanggal} pukul ${targetSlot.jamMulai} WIB.`,
        },
      };
      setSlots((prev) =>
        prev.map((s) => (s.id === targetSlot.id ? { ...s, status: 'TERISI' } : s))
      );
      setSessions((prev) => [demoSession, ...prev]);
      setLatestSessionId(demoSessionId);
      setScreenId('P003');
    }
  };

  const handleResetDemo = () => {
    setSlots(INITIAL_SLOTS);
    setSelectedSlotId(null);
    setIsAnonymous(false);
    setSimulateConflictA1(false);
    setSessions([]);
    setLatestSessionId(null);
    setConflictRef(null);
    setActiveNav('jadwal');
    setScreenId('P001');
  };

  const renderSchedulingContent = () => {
    // A3 explicit or organic empty schedule state
    if (screenId === 'A3' || (screenId === 'P001' && !hasAnyAvailableSlot)) {
      return (
        <ScreenEmptySchedule
          onBackToDashboard={() => setActiveNav('dashboard')}
        />
      );
    }

    // P002 & A2
    if (screenId === 'P002' && selectedCounselor && selectedSlot) {
      return (
        <ScreenBookingSummary
          counselor={selectedCounselor}
          slot={selectedSlot}
          student={STUDENT_PROFILE}
          isAnonymous={isAnonymous}
          onToggleAnonymous={setIsAnonymous}
          simulateConflictA1={simulateConflictA1}
          onToggleSimulateConflictA1={setSimulateConflictA1}
          onConfirm={handleConfirmBooking}
          onBack={() => setScreenId('P001')}
        />
      );
    }

    // A1
    if (screenId === 'A1' && conflictRef) {
      const conflictCounselor = counselors.find(
        (c) => c.id === conflictRef.counselorId
      );
      const conflictSlot = slots.find((s) => s.id === conflictRef.slotId);
      if (conflictCounselor && conflictSlot) {
        return (
          <ScreenSlotUnavailable
            conflictCounselor={conflictCounselor}
            conflictSlot={conflictSlot}
            counselors={counselors}
            updatedSlots={slots}
            onSelectReplacementSlot={handleSelectReplacementFromA1}
            onReturnToList={() => {
              setConflictRef(null);
              setScreenId('P001');
            }}
          />
        );
      }
    }

    // P003
    if (screenId === 'P003' && latestSession) {
      const bookedCounselor = counselors.find(
        (c) => c.id === latestSession.konselorId
      );
      const bookedSlot = slots.find((s) => s.id === latestSession.jadwalId);
      if (bookedCounselor && bookedSlot) {
        return (
          <ScreenBookingSuccess
            session={latestSession}
            counselor={bookedCounselor}
            slot={bookedSlot}
            onViewHistory={() => setActiveNav('riwayat')}
            onBackToDashboard={() => setActiveNav('dashboard')}
          />
        );
      }
    }

    // Default P001
    return (
      <ScreenCounselorList
        counselors={counselors}
        slots={slots}
        selectedSlotId={selectedSlotId}
        onSelectSlot={(id) => setSelectedSlotId(id)}
        onProceedToSummary={handleProceedToSummary}
      />
    );
  };

  return (
    <div className="min-h-screen flex bg-[#F5F8FA] text-[#0F172A]">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          if (nav === 'jadwal' && screenId === 'P003') {
            setSelectedSlotId(null);
            setScreenId('P001');
          }
        }}
        student={STUDENT_PROFILE}
        isAnonymousActive={isAnonymous}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopHeader
          activeNav={activeNav}
          screenId={screenId}
          isAnonymousActive={isAnonymous}
          student={STUDENT_PROFILE}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Scenario Preview Strip for FR-04 Screens & Alternative Flows */}
        <div className="bg-white/80 border-b border-slate-200/70 px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-[#64748B] whitespace-nowrap shrink-0 mr-1">
              Alur Layar FR-04:
            </span>
            {(
              [
                { id: 'P001', label: 'P001 · Daftar Konselor' },
                { id: 'P002', label: 'P002 · Ringkasan' },
                { id: 'A2', label: 'A2 · Mode Anonim' },
                { id: 'A1', label: 'A1 · Jadwal Terisi' },
                { id: 'P003', label: 'P003 · Berhasil' },
                { id: 'A3', label: 'A3 · Jadwal Kosong' },
              ] as const
            ).map((item) => {
              const isSelected = activePreset === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchPreset(item.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#EBF4FB] text-[#0F766E] font-semibold border border-[#CFE3F5]'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="text-xs font-medium text-[#64748B] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            Atur Ulang Jadwal
          </button>
        </div>

        {/* Main Content Viewport */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1200px] w-full">
          {activeNav === 'jadwal' ? (
            renderSchedulingContent()
          ) : (
            <SecondaryViews
              activeNav={activeNav}
              student={STUDENT_PROFILE}
              isAnonymousActive={isAnonymous}
              sessions={sessions}
              counselors={counselors}
              slots={slots}
              onGoToScheduling={() => {
                setActiveNav('jadwal');
                setScreenId('P001');
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
