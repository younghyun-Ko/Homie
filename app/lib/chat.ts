/* ─────────────────────────────────────────────────
   AI Response Engine
   Replace `generateBotResponse` with a real API
   call (e.g. OpenAI / Gemini) in production.
───────────────────────────────────────────────── */

export interface BotResponsePayload {
  text: string;
  richHtml?: string;
}

/* ── Keyword-matched canned responses ── */
const RESPONSE_MAP: Array<{
  keywords: string[];
  build: (input: string) => BotResponsePayload;
}> = [
  {
    keywords: ['전세', '강남', '예산', '찾'],
    build: () => ({
      text: '고객님의 조건을 분석했습니다! 강남구 전세 매물 TOP 3를 추천해 드립니다.',
      richHtml: `
        <table class="w-full text-sm border-collapse mt-2">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">단지명</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">위치</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">전세가</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">면적</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white/5">
              <td class="py-2 px-2 font-medium text-slate-200">래미안 포레스트</td>
              <td class="py-2 px-2 text-slate-400">강남구 개포동</td>
              <td class="py-2 px-2 text-slate-400">4.8억</td>
              <td class="py-2 px-2 text-slate-400">84㎡</td>
            </tr>
            <tr class="border-b border-white/5">
              <td class="py-2 px-2 font-medium text-slate-200">도곡 렉슬</td>
              <td class="py-2 px-2 text-slate-400">강남구 도곡동</td>
              <td class="py-2 px-2 text-slate-400">5.1억</td>
              <td class="py-2 px-2 text-slate-400">79㎡</td>
            </tr>
            <tr>
              <td class="py-2 px-2 font-medium text-slate-200">대치 은마</td>
              <td class="py-2 px-2 text-slate-400">강남구 대치동</td>
              <td class="py-2 px-2 text-slate-400">4.6억</td>
              <td class="py-2 px-2 text-slate-400">77㎡</td>
            </tr>
          </tbody>
        </table>
        <p class="mt-3 text-xs text-slate-500">📌 실거래가 기준 데이터입니다. 계약 전 중개사를 통해 최신 정보를 확인하세요.</p>`,
    }),
  },
  {
    keywords: ['비교', '마포', '용산', '지역', '살기'],
    build: () => ({
      text: '마포구와 용산구를 출퇴근 편의성 · 생활 인프라 기준으로 비교했습니다.',
      richHtml: `
        <table class="w-full text-sm border-collapse mt-2">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">항목</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">마포구</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">용산구</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">지하철</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐⭐</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐☆</td></tr>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">상권</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐⭐</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐⭐</td></tr>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">평균 전세가</td><td class="py-2 px-2 text-slate-400">4.2억</td><td class="py-2 px-2 text-slate-400">5.5억</td></tr>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">공원/녹지</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐☆☆</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐⭐</td></tr>
            <tr><td class="py-2 px-2 font-medium text-slate-200">학군</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐☆☆</td><td class="py-2 px-2 text-slate-400">⭐⭐⭐⭐☆</td></tr>
          </tbody>
        </table>
        <p class="mt-3 text-xs"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/30 font-semibold text-[11px]">💡 추천</span> <span class="text-slate-400">직장인 2인이라면 <strong class="text-slate-200">마포구</strong>가 가성비 우수. 가족이라면 한강 접근성 좋은 <strong class="text-slate-200">용산구</strong>를 추천드려요.</span></p>`,
    }),
  },
  {
    keywords: ['학군', '초등', '자녀', '아이', '교육'],
    build: () => ({
      text: '학군을 최우선으로 고려한 4인 가족 맞춤 매물 TOP 3입니다.',
      richHtml: `
        <ul class="mt-2 space-y-2">
          <li class="text-slate-300 text-sm">🥇 <strong class="text-slate-100">강남구 대치동</strong> <span class="text-slate-400">— 대치 학원가 밀집, 은마·선경 (7~10억)</span></li>
          <li class="text-slate-300 text-sm">🥈 <strong class="text-slate-100">노원구 중계동</strong> <span class="text-slate-400">— 중계 학원가, 합리적 가격 (3.5~5억)</span></li>
          <li class="text-slate-300 text-sm">🥉 <strong class="text-slate-100">양천구 목동</strong> <span class="text-slate-400">— 목동 신시가지 학군, 안정 커뮤니티 (5~8억)</span></li>
        </ul>
        <p class="mt-3 text-xs text-slate-500">📝 예산을 알려주시면 바로 매물을 좁혀 드릴 수 있어요!</p>`,
    }),
  },
  {
    keywords: ['시세', '강동', '동향', '시장'],
    build: () => ({
      text: '강동구 아파트 전세 시세 현황 및 최근 동향입니다.',
      richHtml: `
        <table class="w-full text-sm border-collapse mt-2">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">평형</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">현재 시세</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">1년 전</th>
              <th class="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">변동률</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">59㎡</td><td class="py-2 px-2 text-slate-400">3.2억</td><td class="py-2 px-2 text-slate-400">2.9억</td><td class="py-2 px-2 text-emerald-400">▲ +10.3%</td></tr>
            <tr class="border-b border-white/5"><td class="py-2 px-2 font-medium text-slate-200">84㎡</td><td class="py-2 px-2 text-slate-400">4.5억</td><td class="py-2 px-2 text-slate-400">4.1억</td><td class="py-2 px-2 text-emerald-400">▲ +9.8%</td></tr>
            <tr><td class="py-2 px-2 font-medium text-slate-200">114㎡</td><td class="py-2 px-2 text-slate-400">6.1억</td><td class="py-2 px-2 text-slate-400">5.8억</td><td class="py-2 px-2 text-emerald-400">▲ +5.2%</td></tr>
          </tbody>
        </table>
        <p class="mt-3 text-xs text-slate-500">📈 고덕 강일지구 개발 영향으로 꾸준한 상승세가 이어지고 있습니다.</p>`,
    }),
  },
];

const FALLBACKS: BotResponsePayload[] = [
  {
    text: '말씀하신 조건을 파악했습니다. 조금 더 구체적인 정보가 있으면 더 정확한 매물을 찾을 수 있어요.',
    richHtml: `
      <ul class="mt-2 space-y-1.5">
        <li class="text-slate-300 text-sm">💰 희망 예산 범위 (전세/월세/매매)</li>
        <li class="text-slate-300 text-sm">📍 선호 지역 (구 또는 동 단위)</li>
        <li class="text-slate-300 text-sm">🏠 가구 구성 인원 및 필요 면적</li>
        <li class="text-slate-300 text-sm">🚇 출퇴근 방향 (직장/학교 위치)</li>
      </ul>
      <p class="mt-3 text-xs"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/30 font-semibold text-[11px]">💬 팁</span> <span class="text-slate-400">위 정보를 알려주시면 <strong class="text-slate-200">3분 이내</strong>에 맞춤 매물을 추려드립니다!</span></p>`,
  },
  {
    text: '더 구체적인 조건을 입력해 주시면 최적의 매물을 찾아드릴 수 있어요. 예를 들어 이렇게 말씀해 주세요.',
    richHtml: `
      <ul class="mt-2 space-y-1.5">
        <li class="text-slate-300 text-sm">"신혼부부 2인, 예산 3억, 마포구 월세 원해요"</li>
        <li class="text-slate-300 text-sm">"강남 직장, 30분 이내 전세 4억대"</li>
        <li class="text-slate-300 text-sm">"초등학생 4인 가족, 학군 좋은 곳 6억 이하"</li>
      </ul>`,
  },
  {
    text: '네, 이해했습니다! 최적화된 매물 리스트를 준비 중이에요.',
    richHtml: `
      <ul class="mt-2 space-y-1.5">
        <li class="text-slate-300 text-sm">🗺️ 서울 전 지역 커버리지</li>
        <li class="text-slate-300 text-sm">⚡ 실시간 매물 데이터 반영</li>
        <li class="text-slate-300 text-sm">🤖 AI 선호도 매칭 알고리즘 적용</li>
      </ul>
      <p class="mt-3 text-xs text-slate-500">추가로 궁금한 점이 있으시면 언제든지 질문해 주세요!</p>`,
  },
];

/**
 * Simulated bot response.
 * Replace with: await fetch('/api/chat', { method:'POST', body: JSON.stringify({message}) })
 */
export async function generateBotResponse(
  userInput: string,
  delayMs?: number
): Promise<BotResponsePayload> {
  const lc = userInput.toLowerCase();

  // Simulate network latency
  const wait = delayMs ?? 900 + Math.random() * 1200;
  await new Promise((r) => setTimeout(r, wait));

  for (const entry of RESPONSE_MAP) {
    if (entry.keywords.some((kw) => lc.includes(kw))) {
      return entry.build(userInput);
    }
  }

  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
}

/** Generate UUID for Supabase */
export function uid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/** Format timestamp → HH:MM */
export function formatTime(ts: number): string {
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts));
}
