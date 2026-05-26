/* ─────────────────────────────────────────────────
   MobileSidebar — slide-in drawer + backdrop
───────────────────────────────────────────────── */
'use client';

import type { Conversation } from '@/app/types/chat';

interface MobileSidebarProps {
  isOpen: boolean;
  conversations: Conversation[];
  currentConvId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onClose: () => void;
  activeView: 'chat' | 'dashboard';
  setActiveView: (view: 'chat' | 'dashboard') => void;
}

export default function MobileSidebar({
  isOpen,
  conversations,
  currentConvId,
  onNewChat,
  onSelectChat,
  onClose,
  activeView,
  setActiveView,
}: MobileSidebarProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="md:hidden fixed inset-0 z-50
                   bg-black/60 backdrop-blur-sm
                   animate-fade-in-up"
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className="md:hidden fixed top-0 left-0 z-[60]
                   w-[min(260px,80vw)] h-dvh
                   flex flex-col px-4 py-6
                   bg-white
                   border-r border-gray-200
                   shadow-[8px_0_40px_rgba(0,0,0,0.1)]
                   animate-slide-left"
        role="navigation"
        aria-label="채팅 기록"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 mb-6">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                       bg-gradient-to-br from-[#0085ff] to-[#363eea]
                       shadow-[0_4px_16px_rgba(0,133,255,0.4)]"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <span className="text-[1.125rem] font-bold tracking-[-0.04em] gradient-text">
            Homie(호미)
          </span>
        </div>

        {/* View Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6 border border-gray-200">
          <button
            onClick={() => { setActiveView('chat'); onClose(); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[0.8125rem] font-medium transition-all ${
              activeView === 'chat'
                ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
            }`}
          >
            💬 대화 목록
          </button>
          <button
            onClick={() => { setActiveView('dashboard'); onClose(); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[0.8125rem] font-medium transition-all ${
              activeView === 'dashboard'
                ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
            }`}
          >
            ❤️ 관심 매물
          </button>
        </div>

        {/* New Chat */}
        <button
          onClick={() => { onNewChat(); onClose(); }}
          className="flex items-center gap-2 w-full px-4 py-2.5 mb-6
                     rounded-2xl text-sm font-medium text-slate-100
                     bg-gradient-to-br from-[#0085ff]/25 to-[#363eea]/25
                     border border-[#0085ff]/30
                     transition-all duration-200
                     hover:from-[#0085ff]/38 hover:to-[#363eea]/38
                     active:scale-[0.98]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="text-[#0085ff]" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          새 대화
        </button>

        <p className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-gray-400 px-2 mb-2">
          최근 대화
        </p>

        <nav className="flex-1 overflow-y-auto flex flex-col gap-0.5">
          {conversations.length === 0 && (
            <p className="text-xs text-gray-500 px-2 py-3">아직 대화 기록이 없어요.</p>
          )}
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => {
                onSelectChat(conv.id);
                onClose();
              }}
              className={`
                flex items-center gap-2 px-3 py-2.5 rounded-[14px]
                text-[0.8125rem] text-left transition-all duration-150 w-full
                ${conv.id === currentConvId
                  ? 'bg-gray-100 text-gray-900 border border-gray-200 font-semibold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}
              `}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="opacity-60 flex-shrink-0" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span className="flex-1 truncate">{conv.title}</span>
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3 w-full px-3 py-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center
                         text-[13px] font-semibold flex-shrink-0 text-white
                         bg-gradient-to-br from-[#0085ff] to-[#363eea]"
              aria-hidden="true"
            >
              Y
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-[0.8125rem] font-semibold text-gray-900">사용자</div>
              <div className="text-[0.7rem] text-gray-500">Free Plan</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
