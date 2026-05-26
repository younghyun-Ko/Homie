import React, { useState } from 'react';

export interface PropertyData {
  id: string;
  title: string;
  price: string;
  location: string;
  features: string[];
  matchRate: number;
}

interface PropertyCardProps {
  property: PropertyData;
  onSave?: (property: PropertyData) => void;
  onAsk?: (property: PropertyData) => void;
}

export default function PropertyCard({ property, onSave, onAsk }: PropertyCardProps) {
  const { title, price, location, features, matchRate } = property;
  const [isSaved, setIsSaved] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleSave = () => {
    setIsSaved(!isSaved);
    if (onSave) onSave(property);
  };

  const handleAsk = () => {
    if (onAsk) onAsk(property);
  };

  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl
                 bg-white/60 backdrop-blur-md border border-white/80
                 shadow-[0_8px_32px_rgba(0,0,0,0.06)]
                 transition-all hover:-translate-y-1 hover:bg-white/70"
    >
      {/* Image Placeholder */}
      <div className="relative h-32 w-full bg-gradient-to-br from-indigo-100 to-blue-50 flex items-center justify-center border-b border-black/[0.05]">
        <svg
          className="w-10 h-10 text-indigo-300 drop-shadow-sm"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
        
        {/* Match Rate Badge with Tooltip */}
        <div className="absolute top-2 right-2 flex flex-col items-end">
          <button 
            type="button"
            onClick={() => setShowTooltip(!showTooltip)}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className="px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)] cursor-pointer"
          >
            {matchRate}% 매칭
          </button>
          
          {/* Tooltip */}
          <div className={`absolute top-full right-0 mt-2 w-48 p-3 rounded-xl glass shadow-[0_4px_24px_rgba(0,133,255,0.2)] transition-opacity duration-300 z-10 pointer-events-none ${showTooltip ? 'opacity-100' : 'opacity-0'}`}>
            <div className="text-[0.7rem] text-slate-800 space-y-1">
              <div className="flex justify-between">
                <span>조건 일치도</span>
                <span className="font-bold text-[#0085ff]">90%</span>
              </div>
              <div className="flex justify-between">
                <span>임대인 선호 일치도</span>
                <span className="font-bold text-[#363eea]">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-bold text-slate-800 line-clamp-1">{title}</h3>
        <p className="text-xs text-slate-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {location}
        </p>
        <p className="text-sm font-bold text-[#0085ff] mt-1">{price}</p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {features?.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full text-[10px] font-medium 
                         bg-black/[0.03] text-slate-600 border border-black/[0.05]"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex gap-2 mt-3 pt-3 border-t border-black/[0.05]">
          <button
            onClick={handleSave}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all
              ${isSaved 
                ? 'bg-gradient-to-r from-[#0085ff] to-[#363eea] text-white shadow-[0_4px_16px_rgba(0,133,255,0.3)]' 
                : 'bg-black/[0.03] text-slate-600 hover:bg-black/[0.06]'}`}
          >
            {isSaved ? '❤️ 관심 매물 저장' : '🤍 관심 매물 저장'}
          </button>
          <button
            onClick={handleAsk}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold
                       bg-gradient-to-r from-[#0085ff]/10 to-[#363eea]/10 text-[#0085ff] hover:from-[#0085ff]/20 hover:to-[#363eea]/20 transition-all"
          >
            💬 이 매물에 대해 질문하기
          </button>
        </div>
      </div>
    </div>
  );
}
