/* ─────────────────────────────────────────────────
   MessageList — scrollable messages container
───────────────────────────────────────────────── */
'use client';

import { useEffect, useRef, useState } from 'react';
import type { Message } from '@/app/types/chat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import OnboardingScreen, { type OnboardingData } from './OnboardingScreen';

import type { PropertyData } from './PropertyCard';

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  onQuickStart: (prompt: string) => void;
  onOnboardingComplete?: (data: OnboardingData) => void;
  onSave?: (property: PropertyData) => void;
  onAsk?: (property: PropertyData) => void;
}

export default function MessageList({
  messages,
  isTyping,
  onQuickStart,
  onOnboardingComplete,
  onSave,
  onAsk,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  /* Auto-scroll to bottom on new message */
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  /* Show "scroll to bottom" button when user scrolls up */
  function handleScroll() {
    const el = containerRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distFromBottom > 200);
  }

  function scrollToBottom() {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="relative flex-1 overflow-hidden">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto hide-scrollbar
                   px-4 py-8
                   md:px-10
                   xl:px-[15%]
                   flex flex-col gap-4
                   scroll-smooth"
        role="log"
        aria-live="polite"
        aria-label="대화 내용"
      >
        {/* Empty state: Onboarding screen */}
        {messages.length === 0 && !isTyping && (
          <OnboardingScreen onComplete={onOnboardingComplete || (() => {})} />
        )}

        {/* Message rows (filter out hidden messages) */}
        {messages.filter(msg => !msg.isHidden).map((msg) => (
          <div key={msg.id} className="group animate-fade-in-up">
            <MessageBubble message={msg} onSave={onSave} onAsk={onAsk} />
          </div>
        ))}

        {/* 
          Typing indicator removed because MessageBubble now handles its own 
          skeleton UI (🏠 조건에 맞는 매물을 분석하고 있습니다...) during streaming.
        */}

        {/* Invisible scroll anchor */}
        <div ref={bottomRef} aria-hidden="true" />
      </div>

      {/* Scroll-to-bottom button */}
      <div
        className={`
          absolute bottom-4 left-1/2 -translate-x-1/2
          transition-all duration-250
          ${showScrollBtn
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
        aria-hidden={!showScrollBtn}
      >
        <button
          onClick={scrollToBottom}
          className="flex items-center gap-2 px-4 py-2
                     rounded-full text-[0.8rem] font-medium text-slate-800
                     bg-white/80 border border-black/[0.05]
                     shadow-[0_4px_16px_rgba(0,0,0,0.08)]
                     transition-all duration-150 hover:-translate-y-px
                     hover:bg-white/100"
          aria-label="최신 메시지로 이동"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
          최신 메시지
        </button>
      </div>
    </div>
  );
}
