/* ─────────────────────────────────────────────────
   CapabilityChips — scrollable horizontal tag bar
───────────────────────────────────────────────── */
import { CAPABILITY_CHIPS } from '@/app/lib/constants';

export default function CapabilityChips() {
  return (
    <div
      className="flex items-center gap-2
                 px-4 md:px-6 py-2
                 border-b border-white/[0.13]
                 bg-transparent
                 backdrop-blur-[12px]
                 overflow-x-auto hide-scrollbar"
      role="list"
      aria-label="주요 기능"
    >
      {CAPABILITY_CHIPS.map((chip) => (
        <div
          key={chip.label}
          role="listitem"
          className="flex items-center gap-1.5
                     px-3 py-1
                     rounded-full text-[0.7375rem] font-medium
                     text-slate-400
                     bg-white/[0.06] border border-white/[0.13]
                     whitespace-nowrap
                     transition-all duration-150
                     hover:bg-white/[0.10] hover:text-slate-100 hover:border-white/[0.22]
                     cursor-default"
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: chip.color }}
            aria-hidden="true"
          />
          {chip.label}
        </div>
      ))}
    </div>
  );
}
