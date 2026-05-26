/* ─────────────────────────────────────────────────
   WelcomeScreen — shown when chat is empty
───────────────────────────────────────────────── */
'use client';

import { QUICK_STARTERS } from '@/app/lib/constants';
import type { QuickStarter } from '@/app/types/chat';

interface WelcomeScreenProps {
  onQuickStart: (prompt: string) => void;
}

export default function WelcomeScreen({ onQuickStart }: WelcomeScreenProps) {
  return (
    <div
      className="flex flex-col items-center justify-center text-center
                 flex-1 px-4 py-10 animate-fade-in-up"
    >
      {/* Animated orb */}
      <div
        className="orb-pulse w-20 h-20 rounded-full flex items-center justify-center
                   text-[36px] mb-8
                   bg-gradient-to-br from-[#0085ff] to-[#363eea]
                   border border-[#0085ff]/40
                   shadow-[0_8px_32px_rgba(0,133,255,0.4)]"
        aria-hidden="true"
      >
        🏠
      </div>

      {/* Heading */}
      <h1
        className="text-[clamp(1.5rem,4vw,2.25rem)] font-bold tracking-[-0.04em]
                   leading-tight mb-3 text-slate-100"
      >
        안녕하세요! 저는{' '}
        <span className="gradient-text">Homie(호미) AI</span>입니다.
      </h1>

      {/* Subtitle */}
      <p className="text-[0.9375rem] text-slate-400 max-w-[440px] leading-[1.7] mb-8">
        당신의 취향과 라이프스타일을 분석해 최적의 매물을 매칭해 드립니다.
        <br />
        원하시는 조건을 자유롭게 말씀해 주세요!
      </p>

      {/* Quick-starter grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-[560px]"
        role="list"
        aria-label="빠른 시작 예시"
      >
        {QUICK_STARTERS.map((card, i) => (
          <QuickStarterCard
            key={card.title}
            card={card}
            delay={i * 0.05}
            onSelect={onQuickStart}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Sub-component ── */
function QuickStarterCard({
  card,
  delay,
  onSelect,
}: {
  card: QuickStarter;
  delay: number;
  onSelect: (prompt: string) => void;
}) {
  return (
    <button
      role="listitem"
      onClick={() => onSelect(card.prompt)}
      className="glass-sm rounded-[20px] p-4 text-left
                 transition-all duration-250
                 hover:bg-white/[0.10] hover:border-[#0085ff]/35
                 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]
                 active:scale-[0.98] active:translate-y-0
                 animate-scale-in"
      style={{ animationDelay: `${delay}s` }}
      aria-label={`빠른 시작: ${card.title}`}
    >
      <span className="text-[20px] block mb-2" aria-hidden="true">
        {card.icon}
      </span>
      <div className="text-[0.8125rem] text-slate-400 leading-[1.5]">
        <strong className="block text-slate-100 font-semibold text-[0.875rem] mb-0.5">
          {card.title}
        </strong>
        {card.description}
      </div>
    </button>
  );
}
