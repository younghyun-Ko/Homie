/* ─────────────────────────────────────────────────
   TypingIndicator — animated dots while bot thinks
───────────────────────────────────────────────── */

export default function TypingIndicator() {
  return (
    <div
      className="flex gap-2 items-end animate-fade-in-up"
      role="status"
      aria-label="AI가 응답 중입니다"
    >
      {/* Avatar */}
      <div
        className="w-[30px] h-[30px] rounded-full flex-shrink-0
                   flex items-center justify-center text-[14px]
                   mb-0.5 self-end
                   bg-gradient-to-br from-[#0085ff] to-[#363eea]
                   shadow-[0_2px_10px_rgba(0,133,255,0.35)]
                   border border-[#0085ff]/30"
        aria-hidden="true"
      >
        🏠
      </div>

      {/* Bubble with bouncing dots */}
      <div
        className="glass-sm rounded-[28px] rounded-bl-[8px]
                   px-5 py-4 flex items-center gap-1.5"
      >
        <div className="typing-dot-1 w-1.5 h-1.5 rounded-full bg-[#0085ff] opacity-50" aria-hidden="true" />
        <div className="typing-dot-2 w-1.5 h-1.5 rounded-full bg-[#0085ff] opacity-50" aria-hidden="true" />
        <div className="typing-dot-3 w-1.5 h-1.5 rounded-full bg-[#0085ff] opacity-50" aria-hidden="true" />
      </div>
    </div>
  );
}
