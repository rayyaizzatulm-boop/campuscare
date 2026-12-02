import React from 'react';
import { Counselor } from '../types/counseling';

export const CampusCareLogo: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="11" fill="#0F766E" />
    <path
      d="M20 9.5C14.201 9.5 9.5 14.201 9.5 20C9.5 25.799 14.201 30.5 20 30.5C23.56 30.5 26.706 28.728 28.602 26.018"
      stroke="#CCFBF1"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M20 14.5C17.2 14.5 15 16.75 15 19.5C15 23.2 20 26.5 20 26.5C20 26.5 25 23.2 25 19.5C25 16.75 22.8 14.5 20 14.5Z"
      fill="#99F6E4"
    />
  </svg>
);

const TONE_CLASSES: Record<Counselor['avatarTone'], string> = {
  teal: 'bg-[#E6F7F5] text-[#0F766E] border-[#B2E6DF]',
  blue: 'bg-[#EBF4FB] text-[#1D4ED8] border-[#C7DFF5]',
  sage: 'bg-[#EEF7F2] text-[#15803D] border-[#C6E5D4]',
  slate: 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]',
};

export const CounselorAvatar: React.FC<{
  inisial: string;
  tone: Counselor['avatarTone'];
  size?: 'sm' | 'md' | 'lg';
}> = ({ inisial, tone, size = 'md' }) => {
  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 text-sm rounded-xl'
      : size === 'lg'
        ? 'w-14 h-14 text-lg rounded-2xl'
        : 'w-12 h-12 text-base rounded-xl';

  return (
    <div
      className={`${sizeClass} ${TONE_CLASSES[tone]} border font-display font-semibold flex items-center justify-center shrink-0 select-none`}
      aria-hidden="true"
    >
      {inisial}
    </div>
  );
};

export const SuccessIllustration: React.FC = () => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-24 h-24 mx-auto"
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="54" fill="#F0FDFA" stroke="#CCFBF1" strokeWidth="2" />
    <circle cx="60" cy="60" r="40" fill="#CCFBF1" />
    <rect x="34" y="34" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
    <path
      d="M47 61L56 70L74 51"
      stroke="#0F766E"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const EmptyScheduleIllustration: React.FC = () => (
  <svg
    viewBox="0 0 160 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-40 h-32 mx-auto"
    aria-hidden="true"
  >
    <rect x="20" y="22" width="120" height="88" rx="16" fill="#EBF4FB" />
    <rect x="34" y="32" width="92" height="72" rx="12" fill="#FFFFFF" stroke="#CFE3F5" strokeWidth="2" />
    <path d="M34 50H126" stroke="#CFE3F5" strokeWidth="2" />
    <rect x="52" y="24" width="6" height="14" rx="3" fill="#64748B" />
    <rect x="102" y="24" width="6" height="14" rx="3" fill="#64748B" />
    <rect x="48" y="62" width="18" height="10" rx="4" fill="#F1F5F9" />
    <rect x="71" y="62" width="18" height="10" rx="4" fill="#F1F5F9" />
    <rect x="94" y="62" width="18" height="10" rx="4" fill="#F1F5F9" />
    <rect x="48" y="79" width="18" height="10" rx="4" fill="#F1F5F9" />
    <rect x="71" y="79" width="18" height="10" rx="4" fill="#F1F5F9" />
    <circle cx="114" cy="90" r="18" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
    <path d="M108 90H120" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
