/* ─────────────────────────────────────────────────
   ChatHeader — top bar with bot identity + actions
───────────────────────────────────────────────── */
'use client';

interface ChatHeaderProps {
  onToggleSidebar: () => void;
  onNewChat: () => void;
  onExport: () => void;
}

export default function ChatHeader({
  onToggleSidebar,
  onNewChat,
  onExport,
}: ChatHeaderProps) {
  return (
    <header
      className="flex items-center gap-4 px-4 md:px-6
                 h-16 min-h-[64px] z-10
                 border-b border-white/[0.08]
                 bg-transparent
                 backdrop-blur-[12px]
                 animate-fade-in-up"
    >
      {/* Mobile hamburger (hidden on md+) */}
      <button
        className="md:hidden flex items-center justify-center w-9 h-9 rounded-[14px]
                   text-gray-500 transition-all duration-150
                   hover:bg-gray-100 hover:text-gray-900"
        onClick={onToggleSidebar}
        aria-label="사이드바 열기"
        aria-expanded="false"
      >
        <HamburgerIcon />
      </button>

      {/* Bot identity */}
      <div className="flex items-center gap-3 flex-1">
        <div className="relative flex-shrink-0">
          <div
            className="w-10 h-10 rounded-[14px] flex items-center justify-center
                       bg-gradient-to-br from-[#0085ff] to-[#363eea]
                       shadow-[0_4px_16px_rgba(0,133,255,0.35)]
                       border border-[#0085ff]/30"
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          {/* Online badge */}
          <div
            className="pulse-dot absolute -bottom-0.5 -right-0.5
                       w-3 h-3 rounded-full bg-emerald-400
                       border-2 border-[#06060f]
                       shadow-[0_0_0_0_rgba(52,211,153,0.4)]"
            aria-label="온라인"
          />
        </div>
        <div>
          <div className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-gray-900">
            Homie(호미) AI
          </div>
          <div className="flex items-center gap-1.5 text-[0.75rem] text-gray-500">
            <span
              className="pulse-dot w-2 h-2 rounded-full bg-emerald-400
                         shadow-[0_0_0_0_rgba(52,211,153,0.4)]"
              aria-hidden="true"
            />
            매물 매칭 어시스턴트 · 온라인
          </div>
        </div>
      </div>

      {/* Header action buttons */}
      <div className="flex items-center gap-1.5">
        <HeaderActionButton onClick={onNewChat} label="대화 초기화">
          <RefreshIcon />
        </HeaderActionButton>
        <HeaderActionButton onClick={onExport} label="대화 내보내기">
          <DownloadIcon />
        </HeaderActionButton>
        <HeaderActionButton onClick={() => {}} label="설정">
          <SettingsIcon />
        </HeaderActionButton>
      </div>
    </header>
  );
}

/* ── Sub-component: icon button ── */
function HeaderActionButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-9 h-9 rounded-[14px]
                 text-gray-400 transition-all duration-150
                 hover:bg-gray-100 hover:text-gray-800"
      title={label}
      aria-label={label}
    >
      {children}
    </button>
  );
}

/* ── Icons ── */
function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
function RefreshIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.51" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
    </svg>
  );
}
