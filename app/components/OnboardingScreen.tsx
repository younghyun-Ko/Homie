'use client';

import { useState } from 'react';

export interface OnboardingData {
  regions: string[];
  budget: string;
  priorities: string[];
}

interface OnboardingScreenProps {
  onComplete: (data: OnboardingData) => void;
}

const REGIONS = ['강남구', '서초구', '송파구', '마포구', '용산구', '성동구', '영등포구'];
const BUDGETS = [
  '보증금 1천 / 월세 50 이하',
  '보증금 3천 / 월세 70 이하',
  '보증금 5천 / 월세 100 이하',
  '보증금 1억 / 월세 150 이하',
  '전세 2억 이하',
  '전세 3억 이상',
];
const PRIORITIES = ['채광 좋은', '신축', '역세권', '반려동물 가능', '복층', '풀옵션', '조용한 동네', '주차 편리'];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [isClosing, setIsClosing] = useState(false);

  const toggleRegion = (r: string) => {
    if (selectedRegions.includes(r)) {
      setSelectedRegions(selectedRegions.filter(x => x !== r));
    } else {
      setSelectedRegions([...selectedRegions, r]);
    }
  };

  const togglePriority = (p: string) => {
    if (selectedPriorities.includes(p)) {
      setSelectedPriorities(selectedPriorities.filter(x => x !== p));
    } else {
      setSelectedPriorities([...selectedPriorities, p]);
    }
  };

  const handleSubmit = () => {
    setIsClosing(true);
    setTimeout(() => {
      onComplete({
        regions: selectedRegions.length ? selectedRegions : ['상관없음'],
        budget: selectedBudget || '상관없음',
        priorities: selectedPriorities.length ? selectedPriorities : ['상관없음'],
      });
    }, 400); // Wait for fade-out animation
  };

  return (
    <div className={`flex flex-col items-center justify-center min-h-[80vh] px-4 py-10 transition-all duration-400 ${isClosing ? 'opacity-0 -translate-y-8 pointer-events-none' : 'animate-fade-in-up'}`}>
      <div className="w-full max-w-2xl glass p-8 md:p-10 rounded-[2rem] border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
        
        <div className="text-center mb-8">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#0085ff] to-[#363eea] shadow-[0_4px_16px_rgba(0,133,255,0.4)] flex items-center justify-center text-2xl">
            🏠
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-2">
            당신과 완벽하게 맞는 공간을 찾아드릴게요.
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            원하시는 조건을 선택해 주시면 Homie(호미)가 맞춤 매물을 추천해 드립니다.
          </p>
        </div>

        <div className="space-y-8">
          {/* Region */}
          <section>
            <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
              <span>📍</span> 희망 지역 <span className="text-xs font-normal text-slate-400">(다중 선택 가능)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map(r => (
                <button
                  key={r}
                  onClick={() => toggleRegion(r)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedRegions.includes(r)
                      ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]'
                      : 'bg-white/60 text-slate-600 border border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </section>

          {/* Budget */}
          <section>
            <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
              <span>💰</span> 예산 범위 <span className="text-xs font-normal text-slate-400">(1개 선택)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {BUDGETS.map(b => (
                <button
                  key={b}
                  onClick={() => setSelectedBudget(b)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedBudget === b
                      ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]'
                      : 'bg-white/60 text-slate-600 border border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </section>

          {/* Priority */}
          <section>
            <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
              <span>✨</span> 우선순위 <span className="text-xs font-normal text-slate-400">(다중 선택 가능)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p}
                  onClick={() => togglePriority(p)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedPriorities.includes(p)
                      ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]'
                      : 'bg-white/60 text-slate-600 border border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  # {p}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={handleSubmit}
            className="w-full md:w-auto px-8 py-4 rounded-2xl text-[1rem] font-bold text-white bg-gradient-to-r from-[#0085ff] to-[#363eea] shadow-[0_4px_20px_rgba(0,133,255,0.4)] hover:shadow-[0_6px_24px_rgba(0,133,255,0.5)] hover:-translate-y-1 transition-all active:scale-[0.98]"
          >
            조건에 맞는 매물 찾기
          </button>
        </div>
      </div>
    </div>
  );
}
