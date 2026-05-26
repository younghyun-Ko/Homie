export function handleGeminiError(error: any) {
  console.error('Gemini API Error:', error);
  let message = 'AI 서버와 연결이 지연되고 있습니다.';
  
  if (error instanceof Error) {
    if (error.message.includes('429')) {
      message = '요청이 너무 많아 지연되고 있습니다. 잠시 후 다시 시도해주세요.';
    } else if (error.message.includes('Timeout') || error.message.includes('fetch failed')) {
      message = '서버 응답 시간이 초과되었습니다.';
    } else if (error.message.includes('400')) {
      message = '잘못된 요청입니다. 입력 조건을 확인해주세요.';
    }
  }

  return new Response(
    JSON.stringify({
      status: 'error',
      message,
      details: error instanceof Error ? error.message : '알 수 없는 오류',
    }),
    { status: 502, headers: { 'Content-Type': 'application/json' } }
  );
}
