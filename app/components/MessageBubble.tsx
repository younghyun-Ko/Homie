/* ─────────────────────────────────────────────────
   MessageBubble — single chat message row
───────────────────────────────────────────────── */
'use client';

import { useState } from 'react';
import type { Message, MessageAction } from '@/app/types/chat';
import { formatTime } from '@/app/lib/chat';
import PropertyCard, { PropertyData } from './PropertyCard';

interface MessageBubbleProps {
  message: Message;
  onSave?: (property: PropertyData) => void;
  onAsk?: (property: PropertyData) => void;
}

export default function MessageBubble({ message, onSave, onAsk }: MessageBubbleProps) {
  const isBot = message.role === 'bot';
  const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(null);
  const [copied, setCopied] = useState(false);

  function handleAction(action: MessageAction) {
    if (action === 'copy') {
      navigator.clipboard.writeText(message.text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
    } else if (action === 'like') {
      setFeedback('like');
    } else if (action === 'dislike') {
      setFeedback('dislike');
    }
  }

  // --- Homie JSON Parsing Logic ---
  let plainText = message.text;
  let parsedProperties: PropertyData[] | null = null;
  let hasJsonBlock = false;
  let parseError = false;
  let isParsingStreaming = false;

  if (isBot) {
    const jsonBlockRegex = /```json\s*([\s\S]*?)\s*```/g;
    const match = jsonBlockRegex.exec(message.text);

    if (match) {
      hasJsonBlock = true;
      plainText = message.text.replace(jsonBlockRegex, '').trim();

      try {
        let parsed = JSON.parse(match[1]);
        if (!Array.isArray(parsed)) {
          parsed = [parsed];
        }
        parsedProperties = parsed as PropertyData[];
      } catch (e) {
        parseError = true;
      }
    } else if (message.text.includes('```json')) {
      hasJsonBlock = true;
      plainText = message.text.split('```json')[0].trim();
      if (message.isStreaming) {
        isParsingStreaming = true;
      } else {
        parseError = true;
      }
    } else if (message.isStreaming && message.text === '') {
      // JSON 스트리밍 시작 전 빈 메시지 상태에서도 즉시 스켈레톤 UI를 보여줍니다.
      isParsingStreaming = true;
    }
  }

  const showFallback = hasJsonBlock && parseError && !message.isStreaming;
  if (showFallback) {
    plainText = message.text;
  }

  return (
    <div
      className={`flex gap-2 max-w-full
        ${isBot
          ? 'flex-row animate-slide-left'
          : 'flex-row-reverse animate-slide-right'
        }`}
      role="article"
      aria-label={isBot ? 'AI 응답' : '내 메시지'}
    >
      {/* Avatar */}
      <div
        className={`
          w-[30px] h-[30px] rounded-full flex-shrink-0
          flex items-center justify-center text-[14px]
          mt-1 self-end
          ${isBot
            ? 'bg-white border border-black/10 shadow-sm text-lg'
            : 'bg-gradient-to-br from-sky-400 to-[#0085ff] shadow-[0_2px_10px_rgba(0,133,255,0.2)] text-white'}
        `}
        aria-hidden="true"
      >
        {isBot ? '🏠' : 'Y'}
      </div>

      {/* Content column */}
      <div className={`flex flex-col gap-1 w-full max-w-full md:max-w-[85%] ${isBot ? '' : 'items-end'}`}>
        {/* Sender label */}
        <span className="text-[0.7rem] font-semibold tracking-[0.02em] text-slate-500 px-1">
          {isBot ? 'Homie AI' : '나'}
        </span>

        {/* Bubble (Text Content) */}
        {(plainText || (!hasJsonBlock && !message.richHtml && !(message.isStreaming && plainText === ''))) && (
          <div
            className={`
              px-4 py-3 rounded-[28px] text-[0.9rem] leading-[1.65] break-words inline-block max-w-fit
              ${isBot
                ? `rounded-bl-[8px] text-slate-800
                   bg-white/80
                   backdrop-blur-[20px]
                   border border-black/[0.05]
                   shadow-[0_4px_24px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.4)]`
                : `bg-gradient-to-br from-[#0085ff] to-[#363eea]
                   text-white rounded-br-[8px]
                   shadow-[0_4px_24px_rgba(0,133,255,0.2)]`
              }
            `}
          >
            <div className="whitespace-pre-wrap">{plainText}</div>
            
            {showFallback && (
              <div className="mt-3 text-xs text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-100 font-medium flex gap-2 items-start">
                <span className="text-sm">⚠️</span>
                <span>매물 데이터를 분석하는 중 오류가 발생했습니다.<br/>(형식이 올바르지 않은 JSON 데이터 응답)</span>
              </div>
            )}
            
            {/* Rich HTML content (tables, lists, etc.) */}
            {message.richHtml && !hasJsonBlock && (
              <div
                className={`mt-2.5 pt-2.5 border-t ${isBot ? 'border-black/[0.05]' : 'border-white/[0.12]'}`}
                dangerouslySetInnerHTML={{ __html: message.richHtml }}
              />
            )}
          </div>
        )}

        {/* Loading Skeleton UI for PropertyCard while streaming JSON */}
        {isParsingStreaming && (
          <div className="mt-2 p-4 rounded-2xl bg-white/80 border border-black/[0.05] shadow-[0_8px_32px_rgba(0,0,0,0.06)] animate-pulse w-full max-w-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center animate-spin">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0085ff]"></div>
              </div>
              <div className="text-sm font-semibold text-[#0085ff]">
                🏠 조건에 맞는 매물을 분석하고 있습니다...
              </div>
            </div>
            <div className="h-28 bg-slate-100/50 rounded-xl mb-3 border border-slate-100"></div>
            <div className="h-4 w-3/4 bg-slate-100 rounded-md mb-2"></div>
            <div className="h-4 w-1/2 bg-slate-100 rounded-md"></div>
          </div>
        )}

        {/* Parsed Property Cards Grid/Flex */}
        {parsedProperties && parsedProperties.length > 0 && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {parsedProperties.map((prop, idx) => (
              <PropertyCard key={prop.id || idx} property={prop} onSave={onSave} onAsk={onAsk} />
            ))}
          </div>
        )}

        {/* Meta row */}
        <div className={`flex items-center gap-1 px-1 mt-1 text-[0.68rem] text-slate-400 ${isBot ? '' : 'flex-row-reverse'}`}>
          <time dateTime={new Date(message.timestamp).toISOString()}>
            {formatTime(message.timestamp)}
          </time>
          {isBot && <span>· AI 생성 응답</span>}
        </div>

        {/* Bot message actions */}
        {isBot && !message.isStreaming && (
          <div className="flex gap-0.5 px-1 opacity-40 group-hover:opacity-100 transition-opacity duration-200 mt-1">
            <ActionBtn
              label={copied ? '복사됨!' : '복사'}
              active={copied}
              activeColor="text-emerald-500"
              onClick={() => handleAction('copy')}
            />
            <ActionBtn
              label="도움됨"
              active={feedback === 'like'}
              activeColor="text-emerald-500"
              onClick={() => handleAction('like')}
            />
            <ActionBtn
              label="아쉬워요"
              active={feedback === 'dislike'}
              activeColor="text-pink-500"
              onClick={() => handleAction('dislike')}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ActionBtn({
  label,
  active,
  activeColor,
  onClick,
}: {
  label: string;
  active: boolean;
  activeColor: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-0.5 px-2 py-1 rounded-full text-[0.7rem]
        transition-all duration-150
        ${active ? activeColor : 'text-slate-500 hover:bg-black/5 hover:text-slate-800'}
      `}
    >
      {label}
    </button>
  );
}
