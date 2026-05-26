/* ─────────────────────────────────────────────────
   Static data constants
───────────────────────────────────────────────── */
import type { QuickStarter, CapabilityChip } from '@/app/types/chat';

export const CAPABILITY_CHIPS: CapabilityChip[] = [
  { label: '취향 분석',  color: '#a78bfa' },
  { label: '매물 매칭',  color: '#60a5fa' },
  { label: '시세 비교',  color: '#34d399' },
  { label: '지역 정보',  color: '#f472b6' },
  { label: '학군 분석',  color: '#fb923c' },
];

export const QUICK_STARTERS: QuickStarter[] = [
  {
    icon: '🔍',
    title: '맞춤 매물 검색',
    description: '강남구 전세, 예산 5억, 직장인 2인 기준으로 찾아줘',
    prompt: '강남구 근처에서 직장인 2명이 살 수 있는 전세 매물을 찾고 있어요. 예산은 5억 정도입니다.',
  },
  {
    icon: '📊',
    title: '지역 비교 분석',
    description: '마포구 vs 용산구 거주 환경 비교해줘',
    prompt: '마포구와 용산구 중 어디가 더 살기 좋을까요? 출퇴근과 생활 편의시설 기준으로 비교해 주세요.',
  },
  {
    icon: '🎓',
    title: '학군 맞춤 추천',
    description: '초등학생 자녀 있는 4인 가족을 위한 학군 좋은 매물',
    prompt: '초등학생 자녀가 있는 4인 가족입니다. 학군이 좋은 지역의 아파트 매물을 추천해 주세요.',
  },
  {
    icon: '📈',
    title: '시세 현황 조회',
    description: '강동구 아파트 전세 시세 및 최근 동향 알려줘',
    prompt: '현재 강동구 아파트 전세 시세가 어느 정도인가요? 최근 변동 추이도 알고 싶어요.',
  },
];
