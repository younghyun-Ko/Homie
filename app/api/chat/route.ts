/* ═══════════════════════════════════════════════════════════
   app/api/chat/route.ts
   ───────────────────────────────────────────────────────────
   SERVER-SIDE ONLY — Gemini API 스트리밍 엔드포인트
   ▸ API 키는 환경변수에서만 읽음 (클라이언트 노출 없음)
   ▸ gemini-2.5-flash 모델 사용
   ▸ ReadableStream으로 청크를 실시간 전송
═══════════════════════════════════════════════════════════ */
import { GoogleGenerativeAI, type Content } from '@google/generative-ai';
import { type NextRequest } from 'next/server';
import { SYSTEM_INSTRUCTION } from '@/app/lib/promptUtils';
import { handleGeminiError } from '@/app/utils/geminiErrorHandler';

/* ── 요청 바디 타입 ── */
interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

interface RequestBody {
  messages: ChatMessage[];
}

export async function POST(req: NextRequest) {
  /* ── 1. 환경변수 검증 ── */
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey.startsWith('여기에')) {
    console.error('Missing or invalid GEMINI_API_KEY');
    return new Response(
      JSON.stringify({ status: 'error', message: 'API 키가 설정되지 않았거나 유효하지 않습니다. 서버 관리자에게 문의하세요.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  /* ── 2. 요청 파싱 ── */
  let body: RequestBody;
  try {
    body = await req.json();
    console.log("[API] 요청 수신: 메시지 개수 =", body.messages?.length);
  } catch {
    return new Response(
      JSON.stringify({ error: '잘못된 요청 형식입니다.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { messages } = body;
  if (!messages?.length) {
    return new Response(
      JSON.stringify({ error: '메시지가 없습니다.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  /* ── 3. Gemini 클라이언트 초기화 ── */
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    systemInstruction: SYSTEM_INSTRUCTION,
    generationConfig: {
      // @ts-ignore: To disable thinking mode in recent SDK versions if supported
      thinkingConfig: { thinkingBudget: 0 }
    }
  });

  /* ── 4. 대화 히스토리 변환 및 병합 (연속된 역할 병합 방어) ── */
  const rawHistory = messages.slice(0, -1);
  const history: Content[] = [];
  
  for (const m of rawHistory) {
    const role = m.role === 'bot' ? 'model' : 'user';
    const text = m.text || ' '; // 빈 텍스트 방지
    
    if (history.length > 0 && history[history.length - 1].role === role) {
      // 역할이 같으면 텍스트 병합 (Gemini는 교차 역할을 요구하므로)
      history[history.length - 1].parts[0].text += `\n\n${text}`;
    } else {
      history.push({ role, parts: [{ text }] });
    }
  }

  const currentMessage = messages[messages.length - 1].text;

  /* ── 5. 스트리밍 응답 생성 및 타임아웃 방어 ── */
  try {
    console.log("[API] Gemini 호출 시작");
    const chat = model.startChat({ history });
    
    // 15초 타임아웃
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Timeout: AI 서버 응답이 지연되고 있습니다.')), 15000);
    });

    // race를 통해 스트림 시작을 대기
    const result = await Promise.race([
      chat.sendMessageStream(currentMessage),
      timeoutPromise
    ]) as any;

    /* ── 6. ReadableStream으로 청크를 실시간 전달 ── */
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              console.log("[API] 청크:", text.slice(0, 50).replace(/\n/g, '\\n') + '...');
              controller.enqueue(encoder.encode(text));
            }
          }
          console.log("[API] 스트림 종료");
        } catch (err) {
          console.error("[API] 스트림 에러:", err);
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error) {
    console.error("[API] 에러:", error);
    return handleGeminiError(error);
  }
}
