import React from 'react';

export function SchoolCrestSVG({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 132" className={className} aria-label="Escudo I.E. Simón Bolívar Cusco">
      <path
        d="M16 14 H104 V68 C104 98 60 120 60 120 C60 120 16 98 16 68 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="4"
      />
      <path
        d="M22 20 H98 V66 C98 92 60 112 60 112 C60 112 22 92 22 66 Z"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="2.5"
      />
      {/* Top sky + Cusco sun */}
      <path d="M24 22 H96 V52 H24 Z" fill="#BAE6FD" />
      <circle cx="60" cy="37" r="10" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
      {/* Mountains */}
      <path d="M24 52 L44 35 L60 50 L78 33 L96 52 Z" fill="#0EA5E9" stroke="#0F172A" strokeWidth="2" />
      {/* Open book at bottom */}
      <path
        d="M34 65 Q47 59 60 66 Q73 59 86 65 V88 Q73 82 60 89 Q47 82 34 88 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      <line x1="60" y1="66" x2="60" y2="89" stroke="#0F172A" strokeWidth="2.5" />
      <path d="M38 72 H55 M38 78 H54 M65 72 H82 M66 78 H82" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
      {/* Ribbon */}
      <rect x="26" y="94" width="68" height="14" rx="4" fill="#EA580C" stroke="#0F172A" strokeWidth="2.5" />
      <text x="60" y="104" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
        SIMÓN BOLÍVAR
      </text>
    </svg>
  );
}

export function CharacterAvatar({
  character,
  className = 'w-14 h-14',
}: {
  character: 'Leo' | 'Mia';
  className?: string;
}) {
  if (character === 'Leo') {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-label="Leo">
        <circle cx="48" cy="48" r="44" fill="#DBEAFE" stroke="#0F172A" strokeWidth="3.5" />
        {/* Hair */}
        <path d="M26 42 C26 22 70 22 70 42 L68 35 C58 28 36 30 28 42 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        {/* Face */}
        <circle cx="48" cy="48" r="20" fill="#FDE6C4" stroke="#0F172A" strokeWidth="2.8" />
        <path d="M28 44 C30 24 68 24 68 44 C60 36 42 36 28 44 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.2" />
        {/* Eyes & smile */}
        <circle cx="41" cy="48" r="2.6" fill="#0F172A" />
        <circle cx="55" cy="48" r="2.6" fill="#0F172A" />
        <path d="M42 56 Q48 61 54 56" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        {/* Blue shirt */}
        <path d="M25 82 C27 68 69 68 71 82" fill="#3B82F6" stroke="#0F172A" strokeWidth="2.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" className={className} aria-label="Mia">
      <circle cx="48" cy="48" r="44" fill="#FEE2E2" stroke="#0F172A" strokeWidth="3.5" />
      {/* Top bun */}
      <circle cx="48" cy="18" r="11" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
      {/* Face */}
      <circle cx="48" cy="49" r="20" fill="#F7CFA0" stroke="#0F172A" strokeWidth="2.8" />
      <path d="M28 46 C30 26 68 26 68 46 C59 38 38 38 28 46 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.2" />
      {/* Eyes & smile */}
      <circle cx="41" cy="49" r="2.6" fill="#0F172A" />
      <circle cx="55" cy="49" r="2.6" fill="#0F172A" />
      <path d="M42 57 Q48 62 54 57" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
      {/* Red hoodie */}
      <path d="M24 83 C27 68 69 68 72 83" fill="#EF4444" stroke="#0F172A" strokeWidth="2.8" />
    </svg>
  );
}

export function SelfCheckSmiley({
  level,
  className = 'w-11 h-11',
}: {
  level: 'good' | 'process' | 'improve';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FACC15" stroke="#0F172A" strokeWidth="3.2" />
      <circle cx="22" cy="25" r="3.2" fill="#0F172A" />
      <circle cx="42" cy="25" r="3.2" fill="#0F172A" />
      {level === 'good' && (
        <>
          <circle cx="15" cy="33" r="3.5" fill="#FB7185" opacity="0.6" />
          <circle cx="49" cy="33" r="3.5" fill="#FB7185" opacity="0.6" />
          <path d="M19 37 Q32 50 45 37" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}
      {level === 'process' && (
        <line x1="21" y1="41" x2="43" y2="41" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
      )}
      {level === 'improve' && (
        <path d="M20 45 Q32 35 44 45" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function VocabIllustrationSVG({ letter }: { letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' }) {
  switch (letter) {
    case 'A': // wake up
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="14" y="42" width="92" height="30" rx="6" fill="#93C5FD" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="14" y="34" width="24" height="16" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="32" cy="29" r="10" fill="#FDE6C4" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M23 26 C25 18 40 18 41 26" fill="#1E293B" />
          <rect x="40" y="40" width="66" height="22" rx="5" fill="#FB923C" stroke="#0F172A" strokeWidth="2.5" />
          {/* Alarm clock */}
          <circle cx="96" cy="22" r="12" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M96 15 V22 L101 25" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M81 13 L86 10 M111 13 L106 10" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'B': // get up
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="12" y="54" width="62" height="20" rx="4" fill="#A5F3FC" stroke="#0F172A" strokeWidth="2.5" />
          {/* Kid standing up beside bed */}
          <circle cx="86" cy="24" r="10" fill="#FDE6C4" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="78" y="35" width="16" height="22" rx="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M78 39 L67 28 M94 39 L105 28" stroke="#FDE6C4" strokeWidth="4" strokeLinecap="round" />
          <line x1="81" y1="57" x2="81" y2="76" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="91" y1="57" x2="91" y2="76" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          {/* Sun at window */}
          <rect x="18" y="12" width="26" height="26" rx="3" fill="#FEF9C3" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="31" cy="25" r="7" fill="#FACC15" />
        </svg>
      );
    case 'C': // have breakfast
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="14" y="58" width="92" height="16" rx="4" fill="#FDBA74" stroke="#0F172A" strokeWidth="2.5" />
          {/* Mug */}
          <rect x="24" y="34" width="22" height="24" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M46 39 H52 C54 39 54 51 52 51 H46" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M31 28 Q34 22 31 18 M39 28 Q42 22 39 18" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          {/* Plate + fried egg & bread */}
          <ellipse cx="78" cy="52" rx="22" ry="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="75" cy="51" r="6" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="86" y="32" width="16" height="18" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
        </svg>
      );
    case 'D': // have lunch
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="14" y="58" width="92" height="16" rx="4" fill="#86EFAC" stroke="#0F172A" strokeWidth="2.5" />
          {/* Plate */}
          <circle cx="56" cy="46" r="21" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="50" cy="42" r="8" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="64" cy="48" r="7" fill="#22C55E" stroke="#0F172A" strokeWidth="1.8" />
          <ellipse cx="52" cy="54" rx="8" ry="5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
          {/* Juice glass */}
          <polygon points="88,28 102,28 99,58 91,58" fill="#FB923C" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="96" y1="18" x2="95" y2="34" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'E': // have dinner
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          {/* Night moon */}
          <path d="M96 14 A10 10 0 1 0 106 28 A8 8 0 1 1 96 14 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <rect x="14" y="58" width="92" height="16" rx="4" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          {/* Bowl of warm soup */}
          <path d="M34 40 H86 C86 56 74 62 60 62 C46 62 34 56 34 40 Z" fill="#FB7185" stroke="#0F172A" strokeWidth="2.5" />
          <ellipse cx="60" cy="40" rx="26" ry="6" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M48 29 Q51 22 48 17 M60 27 Q63 20 60 15 M72 29 Q75 22 72 17" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'F': // play football
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="10" y="64" width="100" height="14" rx="4" fill="#86EFAC" stroke="#0F172A" strokeWidth="2.2" />
          {/* Soccer ball */}
          <circle cx="82" cy="54" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="82,47 88,51 86,58 78,58 76,51" fill="#0F172A" />
          {/* Player kicking */}
          <circle cx="42" cy="22" r="9" fill="#FDE6C4" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="35" y="32" width="14" height="20" rx="4" fill="#EF4444" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="39" y1="52" x2="33" y2="70" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="52" x2="64" y2="60" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'G': // watch TV
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <line x1="48" y1="12" x2="58" y2="24" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="72" y1="12" x2="62" y2="24" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="24" y="24" width="72" height="46" rx="8" fill="#334155" stroke="#0F172A" strokeWidth="2.8" />
          <rect x="31" y="31" width="48" height="32" rx="4" fill="#7DD3FC" stroke="#0F172A" strokeWidth="2" />
          <circle cx="55" cy="47" r="9" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <circle cx="87" cy="38" r="3" fill="#FB923C" />
          <circle cx="87" cy="48" r="3" fill="#22C55E" />
          <line x1="40" y1="70" x2="34" y2="78" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <line x1="80" y1="70" x2="86" y2="78" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'H': // study English
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          {/* Open English notebook + pencil */}
          <path
            d="M18 22 Q39 16 60 24 Q81 16 102 22 V68 Q81 62 60 70 Q39 62 18 68 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.8"
          />
          <line x1="60" y1="24" x2="60" y2="70" stroke="#0F172A" strokeWidth="2.5" />
          <text x="39" y="47" textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="800" fontFamily="sans-serif">
            ABC
          </text>
          <line x1="68" y1="36" x2="92" y2="36" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="68" y1="46" x2="92" y2="46" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="68" y1="56" x2="86" y2="56" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          {/* Pencil */}
          <g transform="translate(88 18) rotate(30)">
            <rect x="0" y="0" width="9" height="36" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
            <polygon points="0,36 9,36 4.5,44" fill="#FDE6C4" stroke="#0F172A" strokeWidth="1.8" />
          </g>
        </svg>
      );
  }
}

export function SpiralRings() {
  const rings = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div
      className="hidden sm:flex flex-col justify-between py-6 px-1.5 bg-slate-100/80 border-r-2 border-slate-800 select-none shrink-0"
      aria-hidden="true"
    >
      {rings.map((ring) => (
        <div key={ring} className="flex items-center gap-1">
          <div className="w-3.5 h-3.5 rounded-full bg-slate-800 ring-2 ring-slate-300" />
        </div>
      ))}
    </div>
  );
}

export function SectionHeaderBar({
  roman,
  label,
  rightBadge,
}: {
  roman?: string;
  label: string;
  rightBadge?: string;
}) {
  return (
    <div className="w-full bg-slate-900 px-4 md:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {roman ? (
          <div className="flex items-center bg-gradient-to-r from-orange-400 to-amber-300 border-2 border-slate-900 rounded-md px-3 py-1 -skew-x-12 shadow-[2px_2px_0_#000]">
            <span className="skew-x-12 font-display font-bold text-slate-900 text-sm sm:text-base md:text-lg tracking-wide">
              {roman} | {label}
            </span>
          </div>
        ) : (
          <div className="flex items-center bg-gradient-to-r from-orange-500 to-amber-400 border-2 border-slate-900 rounded-md px-3 py-1 shadow-[2px_2px_0_#000]">
            <span className="font-display font-bold text-white title-outline-sm text-sm sm:text-base md:text-lg tracking-wide">
              {label}
            </span>
          </div>
        )}
      </div>
      {rightBadge && (
        <span className="text-xs md:text-sm font-semibold text-amber-200 tracking-wide">
          {rightBadge}
        </span>
      )}
    </div>
  );
}
