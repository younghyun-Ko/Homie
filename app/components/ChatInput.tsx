/* ─────────────────────────────────────────────────
   ChatInput — auto-resizing textarea with actions
───────────────────────────────────────────────── */
'use client';

import {
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
  type ChangeEvent,
} from 'react';
import type { PropertyData } from './PropertyCard';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  referencedProperty?: PropertyData | null;
  onCancelReference?: () => void;
}

const MAX_HEIGHT = 140;

export default function ChatInput({ onSend, disabled = false, referencedProperty, onCancelReference }: ChatInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /* Auto-resize textarea up to MAX_HEIGHT */
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
  }, []);

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value);
    autoResize();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div
      className="px-4 py-4 md:px-10 xl:px-[15%]
                 border-t border-gray-200
                 bg-white/80
                 backdrop-blur-[32px]"
    >
      {/* Reference Chip */}
      {referencedProperty && (
        <div className="mb-2 flex items-center gap-2 px-3 py-1.5 w-fit rounded-full glass-sm animate-fade-in-up shadow-sm border border-[#0085ff]/20">
          <span className="text-[0.75rem] text-slate-200">
            📌 <span className="font-semibold text-[#0085ff]">[{referencedProperty.title}]</span> 참조 중...
          </span>
          <button
            onClick={onCancelReference}
            className="w-4 h-4 rounded-full flex items-center justify-center text-slate-400 hover:bg-black/20 hover:text-slate-200 transition-colors"
            aria-label="참조 취소"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* Input wrap */}
      <div
        className={`
          flex items-end gap-3
          px-4 py-3
          rounded-[28px]
          bg-gray-100 border border-gray-200
          shadow-[0_2px_12px_rgba(0,0,0,0.04)]
          transition-all duration-250
          ${canSend ? 'border-[#0085ff]/40 shadow-[0_0_0_3px_rgba(0,133,255,0.1)]' : ''}
        `}
      >
        {/* Left action buttons */}
        <div className="flex items-center gap-0.5 pb-1">
          <InputActionBtn label="파일 첨부">
            <AttachIcon />
          </InputActionBtn>
          <InputActionBtn label="이모지">
            <EmojiIcon />
          </InputActionBtn>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          id="chat-input"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="원하시는 매물 조건을 자유롭게 입력하세요... (Shift+Enter로 줄바꿈)"
          rows={1}
          disabled={disabled}
          aria-label="메시지 입력"
          aria-multiline="true"
          className="
            flex-1 bg-transparent text-gray-900 text-[0.9375rem]
            leading-[1.6] py-3 px-2 max-h-[140px] overflow-y-auto
            placeholder:text-gray-500 caret-[#0085ff]
            focus:outline-none disabled:opacity-50
          "
        />

        {/* Send button — rounded-full, 40×40 */}
        <button
          onClick={submit}
          disabled={!canSend}
          aria-label="메시지 전송"
          className={`
            flex items-center justify-center
            w-10 h-10 rounded-full flex-shrink-0
            border transition-all
            ${canSend
              ? `bg-gradient-to-br from-[#0085ff] to-[#363eea] text-white
                 border-[#0085ff]/30
                 shadow-[0_4px_16px_rgba(0,133,255,0.35)]
                 hover:scale-[1.08] hover:-translate-y-px
                 hover:shadow-[0_6px_20px_rgba(0,133,255,0.45)]
                 active:scale-[0.93]`
              : `bg-gray-200 text-gray-400
                 border-gray-200
                 cursor-not-allowed`
            }
          `}
          style={{ transition: 'all 350ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        >
          <SendIcon />
        </button>
      </div>

      {/* Hint row */}
      <p className="mt-2 flex items-center justify-center gap-1.5 text-[0.7rem] text-slate-600">
        <Kbd>Enter</Kbd> 전송
        <span className="opacity-40">·</span>
        <Kbd>Shift</Kbd><Kbd>Enter</Kbd> 줄바꿈
        <span className="opacity-40">·</span>
        AI 응답은 참고용입니다.
      </p>
    </div>
  );
}

/* ── Sub-components ── */
function InputActionBtn({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className="flex items-center justify-center w-8 h-8 rounded-[14px]
                 text-slate-600 transition-all duration-150
                 hover:bg-white/[0.10] hover:text-slate-400"
      title={label}
      aria-label={label}
    >
      {children}
    </button>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="inline-flex items-center px-1.5 py-px rounded
                 bg-white/[0.06] border border-white/[0.13]
                 font-mono text-[0.65rem] text-slate-400"
    >
      {children}
    </kbd>
  );
}

/* ── Icons ── */
function AttachIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

function EmojiIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
