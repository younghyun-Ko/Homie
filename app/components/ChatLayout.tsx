/* ═══════════════════════════════════════════════════════════
   ChatLayout — 최상위 클라이언트 컴포넌트
   ▸ 모든 채팅 상태 소유
   ▸ /api/chat 스트리밍 엔드포인트 소비
   ▸ 청크 단위로 메시지 텍스트를 실시간 업데이트
   ▸ Supabase 연동 (대화 목록 및 내용 저장/불러오기)
═══════════════════════════════════════════════════════════ */
'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import type { Message, Conversation } from '@/app/types/chat';
import { uid } from '@/app/lib/chat';
import { getConversations, getMessages, createConversation, saveMessage, savePropertyToChat } from '@/app/actions/chat';
import type { PropertyData } from './PropertyCard';

import Sidebar from './Sidebar';
import MobileSidebar from './MobileSidebar';
import ChatHeader from './ChatHeader';
import CapabilityChips from './CapabilityChips';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import SavedPropertiesDashboard from './SavedPropertiesDashboard';
import type { OnboardingData } from './OnboardingScreen';

export default function ChatLayout() {
  /* ── 상태 ── */
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConvId, setCurrentConvId] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [referencedProperty, setReferencedProperty] = useState<PropertyData | null>(null);
  const [activeView, setActiveView] = useState<'chat' | 'dashboard'>('chat');

  /* 진행 중인 스트림을 중단할 수 있도록 AbortController 보관 */
  const abortRef = useRef<AbortController | null>(null);

  /* ESC → 모바일 사이드바 닫기 */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsMobileSidebarOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  /* ── Supabase Select: 대화 목록 불러오기 ── */
  useEffect(() => {
    async function loadConversations() {
      const data = await getConversations();
      setConversations(data);
    }
    loadConversations();
  }, []);

  /* ── Supabase Select: 대화 메시지 불러오기 ── */
  useEffect(() => {
    if (!currentConvId) {
      setMessages([]);
      return;
    }
    
    async function loadMessages() {
      const data = await getMessages(currentConvId as string);
      setMessages(data);
    }
    loadMessages();
  }, [currentConvId]);

  /* ── 스트리밍 메시지 전송 ── */
  const sendMessage = useCallback(
    async (userText: string, options?: { isHidden?: boolean }) => {
      if (!userText.trim() || isStreaming) return;

      let actualText = userText.trim();
      if (referencedProperty) {
        actualText = `[참조 중인 매물 정보: ${JSON.stringify(referencedProperty)}]\n\n${actualText}`;
        setReferencedProperty(null);
      }

      /* 1. 사용자 메시지 추가 */
      const userMsg: Message = {
        id: uid(),
        role: 'user',
        text: actualText,
        referencedProperty: referencedProperty || undefined,
        timestamp: Date.now(),
        isHidden: options?.isHidden,
      };

      /* 스트리밍 중일 봇 메시지 placeholder */
      const botMsgId = uid();
      const botMsgPlaceholder: Message = {
        id: botMsgId,
        role: 'bot',
        text: '',
        timestamp: Date.now(),
        isStreaming: true,
      };

      const nextMessages = (prev: Message[]) => [...prev, userMsg, botMsgPlaceholder];
      setMessages((prev) => nextMessages(prev));
      setIsStreaming(true);

      /* 2. 대화 히스토리 등록 & 메시지 DB Insert */
      let convId = currentConvId;
      if (!convId) {
        convId = uid();
        const title = userText.slice(0, 38) + (userText.length > 38 ? '…' : '');
        setCurrentConvId(convId);
        
        setConversations((prev) => [
          { id: convId!, title, createdAt: Date.now() },
          ...prev,
        ]);
        
        await createConversation(convId, title);
      }

      await saveMessage(userMsg, convId, options?.isHidden);

      /* 3. /api/chat 스트리밍 fetch */
      const controller = new AbortController();
      abortRef.current = controller;

      let fullBotResponse = '';

      try {
        const historyForApi = messages
          .concat(userMsg)
          .map((m) => ({ role: m.role, text: m.text }));

        console.log("[Client] fetch 호출 직전 - /api/chat");
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: historyForApi }),
          signal: controller.signal,
        });

        if (!res.ok) {
          let errMsg = `서버 오류 (${res.status})`;
          try {
            const json = await res.json();
            errMsg = json.message || json.error || errMsg;
          } catch { /* 무시 */ }

          setMessages((prev) =>
            prev.map((m) =>
              m.id === botMsgId
                ? { ...m, text: `⚠️ ${errMsg}`, isStreaming: false, isError: true }
                : m
            )
          );
          setIsStreaming(false);
          return;
        }

        /* 4. 스트리밍 청크 소비 */
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            console.log("[Client] reader.read() done = true");
            break;
          }

          const chunk = decoder.decode(value, { stream: true });
          console.log("[Client] 청크 수신:", chunk.slice(0, 50).replace(/\n/g, '\\n') + '...');
          fullBotResponse += chunk;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === botMsgId
                ? { ...m, text: m.text + chunk }
                : m
            )
          );
        }

        /* 5. 스트리밍 완료 → isStreaming 해제 및 DB에 봇 메시지 Insert */
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId ? { ...m, isStreaming: false } : m
          )
        );

        await saveMessage(
          { id: botMsgId, role: 'bot', text: fullBotResponse, timestamp: Date.now() },
          convId
        );

      } catch (err) {
        if ((err as Error).name === 'AbortError') return;

        console.error('[ChatLayout] 스트리밍 오류:', err);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId
              ? {
                  ...m,
                  text: '⚠️ 네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
                  isStreaming: false,
                  isError: true,
                }
              : m
          )
        );
      } finally {
        console.log("[Client] setIsStreaming(false) 호출 직전");
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isStreaming, currentConvId, messages]
  );

  /* ── 새 대화 ── */
  const startNewChat = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setCurrentConvId(null);
    setIsStreaming(false);
    setIsMobileSidebarOpen(false);
  }, []);

  /* ── 대화 내보내기 ── */
  function exportChat() {
    if (!messages.length) return;
    const lines = messages
      .filter((m) => !m.isError)
      .map((m) => {
        const t = new Date(m.timestamp).toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        });
        return `[${t}] ${m.role === 'bot' ? 'Homie(호미) AI' : '나'}: ${m.text}`;
      });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `homie-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ── 매물 상호작용 ── */
  const handleSaveProperty = async (property: PropertyData) => {
    if (!currentConvId) return;
    
    const result = await savePropertyToChat(currentConvId, property);
    if (!result.success) {
      console.error('Failed to save property:', result.error);
    }
  };

  const handleAskProperty = (property: PropertyData) => {
    setActiveView('chat');
    if (!currentConvId) {
      startNewChat();
    }
    setReferencedProperty(property);
  };

  /* ── 온보딩 완료 처리 ── */
  const handleOnboardingComplete = (data: OnboardingData) => {
    const contextText = `[System: User Onboarding Data - 희망 지역: ${data.regions.join(', ')}, 예산: ${data.budget}, 우선순위: ${data.priorities.join(', ')}]\n\n설정하신 조건을 바탕으로 저에게 꼭 맞는 매물을 추천해 주세요!`;
    sendMessage(contextText, { isHidden: true });
  };

  /* ── 렌더 ── */
  return (
    <>
      <MobileSidebar
        isOpen={isMobileSidebarOpen}
        conversations={conversations}
        currentConvId={currentConvId}
        onNewChat={startNewChat}
        onSelectChat={(id) => setCurrentConvId(id)}
        onClose={() => setIsMobileSidebarOpen(false)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <div className="relative z-[2] flex h-dvh overflow-hidden">
        <Sidebar
          conversations={conversations}
          currentConvId={currentConvId}
          onNewChat={startNewChat}
          onSelectChat={(id) => setCurrentConvId(id)}
          activeView={activeView}
          setActiveView={setActiveView}
        />

        <section className="flex flex-col flex-1 min-w-0 h-dvh" aria-label="채팅 영역">
          <ChatHeader
            onToggleSidebar={() => setIsMobileSidebarOpen(true)}
            onNewChat={startNewChat}
            onExport={exportChat}
          />
          {activeView === 'chat' ? (
            <>
              <CapabilityChips />
              <MessageList
                messages={messages}
                isTyping={isStreaming && messages.at(-1)?.text === ''}
                onQuickStart={sendMessage}
                onOnboardingComplete={handleOnboardingComplete}
                onSave={handleSaveProperty}
                onAsk={handleAskProperty}
              />
              <ChatInput 
                onSend={sendMessage} 
                disabled={isStreaming} 
                referencedProperty={referencedProperty} 
                onCancelReference={() => setReferencedProperty(null)} 
              />
            </>
          ) : (
            <SavedPropertiesDashboard onAskProperty={handleAskProperty} />
          )}
        </section>
      </div>
    </>
  );
}
