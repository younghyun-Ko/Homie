'use client';

import { useState, useEffect } from 'react';
import { getSavedProperties } from '@/app/actions/chat';
import PropertyCard, { type PropertyData } from './PropertyCard';

interface SavedPropertiesDashboardProps {
  onAskProperty: (property: PropertyData) => void;
}

export default function SavedPropertiesDashboard({ onAskProperty }: SavedPropertiesDashboardProps) {
  const [savedProperties, setSavedProperties] = useState<PropertyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSavedProperties() {
      setIsLoading(true);
      try {
        const properties = await getSavedProperties();
        setSavedProperties(properties);
      } catch (error) {
        console.error('Failed to load saved properties:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadSavedProperties();
  }, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="pulse-dot w-8 h-8 rounded-full bg-[#0085ff] opacity-50" />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-10 hide-scrollbar">
      <div className="max-w-6xl mx-auto w-full animate-fade-in-up">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800">
            내가 찜한 매물 <span className="text-[#0085ff]">({savedProperties.length}개)</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            마음에 드는 매물에 대해 호미(Homie)에게 자유롭게 질문해 보세요.
          </p>
        </div>

        {savedProperties.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-12 mt-10 rounded-[28px] glass border border-white/50 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl mb-4 text-slate-300">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">아직 찜한 매물이 없습니다</h3>
            <p className="text-sm text-slate-500 max-w-[300px] leading-relaxed">
              채팅창에서 챗봇에게 조건에 맞는 매물을 추천받고 <br/>
              하단의 하트 버튼을 눌러 저장해 보세요!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={{...property, matchRate: property.matchRate || 95}} // Default match rate if missing
                onAsk={() => onAskProperty(property)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
