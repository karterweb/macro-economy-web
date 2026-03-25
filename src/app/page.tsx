"use client";

import React, { useState, useEffect } from "react";
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend
} from "recharts";
import {
  ShieldAlert, ServerCrash, Bell, Search, ArrowDownRight, Loader2, Globe, Building2, Droplets
} from "lucide-react";
import TooltipWrapper from "@/components/TooltipWrapper";

export default function Dashboard() {
  const [data, setData] = useState<any>({ igv: [], hyg: [], koreaRates: {}, fssData: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/macro')
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
      });
  }, []);

  const lastVal = (arr: any[]) => arr?.length > 0 ? arr[arr.length - 1].value : 0;
  
  const syncChartsByDate = (targetArr: any[], y1Key: string, arr1: any[], y2Key: string, arr2: any[]) => {
    return targetArr?.map((item: any) => {
      const date = item.date;
      const getVal = (arr: any[]) => arr?.find(a => a.date === date)?.value || null;
      return {
        date: date.substring(5),
        [y1Key]: getVal(arr1),
        [y2Key]: getVal(arr2)
      };
    }).filter((d: any) => d[y1Key] !== null && d[y2Key] !== null) || [];
  };

  const globalChartData = syncChartsByDate(data.igv, "SaaS ETF ($)", data.igv, "하이일드채권 ETF ($)", data.hyg);

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-[#0a0e17]/50 px-6 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="지표 검색..." className="h-10 w-64 rounded-full border border-slate-700 bg-slate-800/50 pl-10 pr-4 text-sm text-slate-200 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-8">
          
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">프라이빗 크레딧 유동성 & 건전성 모니터</h1>
              <p className="text-sm text-slate-400">비은행권(Shadow Banking) 익스포저 관리 및 단기 자금시장 펀드런 조기 경보 대시보드</p>
            </div>
            {loading ? (
              <div className="flex items-center gap-2 text-sm text-blue-400"><Loader2 className="h-4 w-4 animate-spin"/> 리얼 데이터 파싱중...</div>
            ) : (
              <div className="flex items-center gap-2 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-full">
                한국은행 ECOS 정식 API 연동 처리 완료
              </div>
            )}
          </div>

          {!loading && (
            <div className="space-y-10">
              
              {/* SECTION 1: GLOBAL SHOCK */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="h-5 w-5 text-purple-400" />
                  <h2 className="text-xl font-medium text-white">1단계. 리스크 발원: 실물 담보 가치 훼손 및 신용 경색 (해외 자산)</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* 글로벌 담보 하락 (SaaS) */}
                  <div className="glass-panel p-5">
                    <TooltipWrapper title="SW/SaaS 기업가치 (담보물)" content="사모신용 대출의 1차 담보인 SaaS 기업들의 현금흐름(매출) 가치가 하락하고 있는지 실시간 점검합니다." source="Yahoo Finance (iShares Expanded Tech-Software Sector ETF)">
                      <h3 className="text-sm text-slate-400 mb-2 cursor-help">북미 SaaS 밸류에이션 (IGV)</h3>
                    </TooltipWrapper>
                    <p className="text-3xl font-bold text-white mb-4">${lastVal(data.igv).toFixed(2)}</p>
                    <div className="h-24">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.igv}>
                          <YAxis domain={['auto', 'auto']} hide />
                          <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* 글로벌 신용 경색 (하이일드) */}
                  <div className="glass-panel p-5">
                    <TooltipWrapper title="글로벌 투기등급 사모신용 경색" content="담보 부실 우려로 인해 사모펀드 자금 회수(펀드런)가 발생하면 매도 압력으로 이 ETF의 가격이 폭락합니다." source="Yahoo Finance (iShares iBoxx $ High Yield Corporate Bond ETF)">
                      <h3 className="text-sm text-slate-400 mb-2 cursor-help">미국 하이일드채권 (HYG)</h3>
                    </TooltipWrapper>
                    <p className="text-3xl font-bold text-white mb-4">${lastVal(data.hyg).toFixed(2)}</p>
                    <div className="h-24">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data.hyg}>
                          <defs>
                            <linearGradient id="colorHyg" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <YAxis domain={['auto', 'auto']} hide />
                          <Area type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorHyg)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="glass-panel p-5 flex flex-col justify-center bg-slate-800/20">
                    <h3 className="text-base text-slate-300 mb-2 font-medium">글로벌 펀드런 전이 상관성</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      AI의 부상이 촉발한 "창조적 파괴"가 <strong>SaaS 담보력 하락(자주색)</strong>을 야기하고, 이것이 사모펀드 <strong>신용 위기(빨간색)</strong>로 곧장 인과되는 흐름입니다. 양 지표가 동반 하강 시 위험합니다.
                    </p>
                  </div>
                </div>
              </section>

              {/* SECTION 2: DOMESTIC NBFI & LIQUIDITY TRANSFER */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="h-5 w-5 text-blue-400" />
                  <h2 className="text-xl font-medium text-white">2단계. 시스템 위기 전이: 국내 단기자금시장 유동성 & 비은행권 건전성</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {/* CD 91일물 금리 (단기 유동성 가늠자) */}
                  <TooltipWrapper title="초단기 유동성 시장 심박수" content="한국은행 기준금리와 무관하게 시장 신뢰가 깨지면 기관들은 이중으로 돈을 조입니다. 기준금리와 CD금리의 괴리(갭)가 커지면 비상등입니다." source="한국은행 ECOS (경제통계시스템) Open API">
                    <div className="glass-panel w-full p-5 border-l-4 border-l-red-500 hover:bg-slate-800/60 transition-colors cursor-help h-full flex flex-col justify-center">
                      <Droplets className="h-5 w-5 text-red-500 mb-2" />
                      <p className="text-sm text-slate-400 mb-1">CD 91 / B.O.K 기준금리</p>
                      <div className="flex items-baseline gap-2 mb-1">
                        <p className="text-3xl font-bold text-white">{data.koreaRates.cd ? data.koreaRates.cd.toFixed(2) : '-'}<span className="text-lg font-normal text-slate-500">%</span></p>
                        <p className="text-sm font-medium text-slate-400">
                          (기준 {data.koreaRates.baseRate ? data.koreaRates.baseRate.toFixed(2) : '-'}%)
                        </p>
                      </div>
                      {(()=>{
                         const cd = data.koreaRates.cd;
                         const base = data.koreaRates.baseRate;
                         if(!cd || !base) return <span className="text-xs text-slate-500 mt-2">스프레드 계산중...</span>;
                         
                         const spread = cd - base;
                         let status = "정상 (안정적)";
                         let color = "text-green-400 bg-green-500/10 border-green-500/20";
                         
                         if(spread >= 0.8) {
                           status = "⚠️ 심각 (신용 경색/펀드런)";
                           color = "text-red-400 bg-red-500/10 border-red-500/20";
                         } else if(spread >= 0.4) {
                           status = "경고 (자금줄 타이트)";
                           color = "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
                         }
                         
                         return (
                           <div className={`mt-2 inline-flex items-center self-start gap-1.5 px-2 py-1 rounded-md border text-xs font-semibold ${color}`}>
                             <span>격차: +{spread.toFixed(2)}%p</span>
                             <span className="opacity-80">|</span>
                             <span>{status}</span>
                           </div>
                         );
                      })()}
                    </div>
                  </TooltipWrapper>

                  {/* 신용 스프레드 (회사채 - 국고채) */}
                  <TooltipWrapper title="국내 자본시장의 신용 공포" content="국가(국고채) 대비 일반 회사(미보증 AA-)가 추가로 물어야 하는 이자의 차이(스프레드)입니다. 통상 0.5%~0.8%가 정상이며 1.0%를 넘으면 회사 대출을 극히 꺼린다는 의미입니다." source="한국은행 ECOS 통계 기반 신용 스프레드 직접 산출">
                    <div className="glass-panel w-full p-5 border-l-4 border-l-yellow-500 hover:bg-slate-800/60 transition-colors cursor-help h-full flex flex-col justify-center">
                      <ShieldAlert className="h-5 w-5 text-yellow-500 mb-2" />
                      <p className="text-sm text-slate-400 mb-1">회사채 신용 스프레드</p>
                      <p className="text-3xl font-bold text-white mb-1">{data.koreaRates.spread ? data.koreaRates.spread.toFixed(2) : '-'} <span className="text-lg font-normal text-slate-500">%p</span></p>
                      {(()=>{
                         const spread = data.koreaRates.spread;
                         if(!spread) return <span className="text-xs text-slate-500 mt-2">계산중...</span>;
                         
                         let status = "정상 (유동성 양호)";
                         let color = "text-green-400 bg-green-500/10 border-green-500/20";
                         
                         if(spread >= 1.2) {
                           status = "⚠️ 심각 (기업어음 부도율 증가)";
                           color = "text-red-400 bg-red-500/10 border-red-500/20";
                         } else if(spread >= 0.8) {
                           status = "경고 (대출 금리 급등)";
                           color = "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
                         }
                         
                         return (
                           <div className={`mt-2 inline-flex items-center self-start gap-1.5 px-2 py-1 rounded-md border text-xs font-semibold ${color}`}>
                             <span>AA- 회사채 기준</span>
                             <span className="opacity-80">|</span>
                             <span>{status}</span>
                           </div>
                         );
                      })()}
                    </div>
                  </TooltipWrapper>

                  {/* 증권사 PF 또는 NPL 등 가장 직접적인 위험군 표출 */}
                  <TooltipWrapper title="비은행권 그림자 금융의 구조적 부실" content="이자를 미래로 넘기는 PIK 대출구조의 현주소입니다. 해외 부동산/사모신용 사태와 한국 PF 사태는 구조가 놀랍게 일치합니다." source="금융감독원(FSS) 통계 및 보도자료 공시">
                    <div className="glass-panel w-full p-5 border-l-4 border-l-blue-500 hover:bg-slate-800/60 transition-colors cursor-help h-full flex flex-col justify-center">
                      <ServerCrash className="h-5 w-5 text-blue-500 mb-2" />
                      <p className="text-sm text-slate-400 mb-1">최근 저축은행 NPL (고정이하여신)</p>
                      <p className="text-3xl font-bold text-white mb-1">{data.fssData[data.fssData.length-1]?.["저축은행 NPL비율"]}%</p>
                      <div className={`mt-2 inline-flex items-center self-start gap-1.5 px-2 py-1 rounded-md border text-xs font-semibold ${data.fssData[data.fssData.length-1]?.["저축은행 NPL비율"] >= 6.0 ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'}`}>
                         <span>{data.fssData[data.fssData.length-1]?.["저축은행 NPL비율"] >= 6.0 ? "⚠️ 심각 (회수불능 채권 비율 6% 돌파)" : "요주의 (잠재 부실률 상승)"}</span>
                      </div>
                    </div>
                  </TooltipWrapper>
                </div>

                <div className="glass-panel p-6 h-[320px]">
                  <h3 className="text-sm text-slate-400 mb-6">▶ 감독 당국 건전성 공시: 국내 그림자금융(비은행)의 뇌관, PF 및 부실채권 증가세 추이</h3>
                  <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={data.fssData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="quarter" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                      <RechartsTooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                      <Legend verticalAlign="top" height={36} iconType="circle" />
                      <Bar dataKey="부동산PF 연체율(증권)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="저축은행 NPL비율" fill="#eab308" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

            </div>
          )}
        </div>
      </div>
    </>
  );
}
