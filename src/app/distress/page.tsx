"use client";

import React, { useState, useEffect } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts";
import { ServerCrash, Building2, HardHat, Loader2, Search } from "lucide-react";
import TooltipWrapper from "@/components/TooltipWrapper";

export default function DistressPage() {
  const [data, setData] = useState<any>({ dartData: [], fssData: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/macro')
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-[#0a0e17]/50 px-6 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="실물 펀더멘털 데이터 딥다이브..." className="h-10 w-80 rounded-full border border-slate-700 bg-slate-800/50 pl-10 pr-4 text-sm text-slate-200 focus:outline-none" />
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 h-full">
        <div className="mx-auto max-w-5xl space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">내부 뇌관 점검: 기업·부동산 부실 현황</h1>
              <p className="text-slate-400">
                Data.go.kr, KOSIS, DART (한국은행, 통계청, 금융감독원) 원본 통계를 바탕으로 "결과적 증시 하락" 이전의 "원인적 기초자산 담보 붕괴"를 추적합니다.
              </p>
            </div>
            {loading ? (
              <div className="flex items-center gap-2 text-sm text-yellow-400"><Loader2 className="h-4 w-4 animate-spin"/> KOSIS/DART 병합중...</div>
            ) : (
              <div className="flex items-center gap-2 text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-3 py-1.5 rounded-full">
                공공데이터 분기 공시 연동 완료
              </div>
            )}
          </div>

          {!loading && (
            <div className="space-y-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 border-t-4 border-t-red-500">
                  <div className="flex items-start justify-between mb-4">
                    <TooltipWrapper title="한계기업 (Zombie Companies)" content="벌어들인 영업이익으로 대출 이자조차 내지 못하는(이자보상배율 1 미만) 상태가 수년째 지속되는 기업입니다. 이 비중표가 치솟으면 DART 상장사 중 다수가 시한폭탄이라는 뜻입니다." source="한국은행 (BOK) / DART 재무제표 종합">
                      <h2 className="text-lg font-semibold text-white flex items-center cursor-help gap-2">
                        <ServerCrash className="h-5 w-5 text-red-400"/> 이자보상배율 1미만 (한계기업 비중)
                      </h2>
                    </TooltipWrapper>
                  </div>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    SaaS 기술 혁신(AI)이 전통 기업의 영업 현금흐름을 어떻게 말라붙게 하는지 실물 경제에서 보여주는 핵심 척도입니다. 결국 그림자 금융의 차주(대출자)들이 연착륙하지 못하고 부도가 날 수 있음을 경고합니다.
                  </p>
                  <div className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data.dartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="quarter" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={val => `${val}%`} />
                        <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                        <Line type="monotone" dataKey="한계기업 비중(%)" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-panel p-6 border-t-4 border-t-yellow-500">
                  <div className="flex items-start justify-between mb-4">
                    <TooltipWrapper title="전국 미분양 주택 통계" content="부동산 PF 부실 폭발(비은행권 자산 붕괴)의 1차 선행지표입니다. 아파트가 안 팔리면 분양 대금이 안 들어오고, 이는 브릿지론 연장 실패로 이어집니다." source="국토교통부 (Data.go.kr / KOSIS 통계청)">
                      <h2 className="text-lg font-semibold text-white flex items-center cursor-help gap-2">
                        <Building2 className="h-5 w-5 text-yellow-400"/> 전국 미분양 주택 추이 (PF 뇌관)
                      </h2>
                    </TooltipWrapper>
                  </div>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    김용범 실장님이 우려한 "유동성 불일치"는 미국엔 'SaaS 펀드'로, 한국엔 'PF 신탁'으로 나타납니다. 미분양이 쌓이면 이 비유동성 담보물이 환금성을 잃어 제2금융권의 뱅크런 트리거가 됩니다.
                  </p>
                  <div className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.dartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="quarter" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={val => `${val}만`} />
                        <RechartsTooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                        <Bar dataKey="미분양 주택(만호)" fill="#eab308" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-6">
                <div className="flex items-center gap-3 mb-4 border-b border-slate-700 pb-4">
                  <HardHat className="h-6 w-6 text-slate-300" />
                  <h3 className="text-xl font-medium text-white">종합 진단 요약</h3>
                </div>
                <div className="text-slate-300 text-sm leading-relaxed space-y-4">
                  <p>
                    <strong>DART 및 KOSIS 공공데이터 펀더멘털 분석 결과,</strong> 시장의 위기는 여전히 단순한 '투자 심리 위축'을 넘어 현금흐름 창출 능력이 영구적으로 훼손되는 구조적 문제(신용경색)와 직결되어 있습니다.
                  </p>
                  <p>
                    특히 이자보상배율 1미만 기업들(영업이익으로 이자조차 못 내는 기업)의 비중이 18%에 육박하는 등 우상향 곡선을 그리는 현상은 미국 테크 시장뿐만 아니라 <strong>국내 산업에서도 실물 담보 가치의 약화가 매우 빠르게, 그리고 소리없이 진행되고 있음</strong>을 뒷받침합니다. 
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </>
  );
}
