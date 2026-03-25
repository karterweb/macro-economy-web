import React from "react";
import { ArrowRight, AlertTriangle, ShieldAlert } from "lucide-react";

export default function CorrelationPage() {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 h-full">
      <div className="mx-auto max-w-4xl space-y-8">
        
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">프라이빗 크레딧 펀드런-전이 메커니즘</h1>
          <p className="text-slate-400">
            사모신용 안정성이 왜 환율/코스피와 같은 주식시장이 아닌, <strong>"단기 자금시장 유동성 경색"과 "그림자 금융 건전성"</strong>으로만 정확하게 추적되는지 논증합니다.
          </p>
        </div>

        <div className="glass-panel p-8 space-y-10">
          
          <div className="relative border-l-2 border-purple-500/50 pl-6 pb-2">
            <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500">
              <span className="text-xs font-bold text-purple-400">1</span>
            </div>
            <h3 className="text-xl font-medium text-white mb-3">[원인] 압도적 AI 기술력과 기초자산(담보)의 부실화</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              AI 혁신은 너무 강력해서 기존 SW(SaaS) 기업들의 진입장벽과 구조를 허물어버렸습니다. 사모펀드들은 SaaS 기업들의 반복적인 구독매출을 영원한 우량 담보로 믿고 대출(사모신용)을 해줬으나, 기업들의 현금흐름이 무너지면서 막대한 NAV(장부상 펀드가치) 손실이 발생합니다.
            </p>
            <div className="flex bg-slate-800/40 p-4 rounded-lg items-center gap-4">
              <div className="flex-1 border border-slate-700 rounded-md p-3 text-center">
                <span className="text-xs text-slate-400 block mb-1">모니터링 대상</span>
                <strong className="text-purple-400">SaaS ETF(IGV) 및 미국 하이일드 채권금리 폭등</strong>
              </div>
            </div>
          </div>

          <div className="relative border-l-2 border-yellow-500/50 pl-6 pb-2">
            <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500">
              <span className="text-xs font-bold text-yellow-500">2</span>
            </div>
            <h3 className="text-xl font-medium text-white mb-3">[환상] 비유동성 자산의 유동화(Maturity Mismatch)의 붕괴</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              기초자산이 팔리지 않는 비유동성 자산인데도, 시장이 호황일 땐 투자자들에게 언제든 개방형 펀드처럼 돈을 돌려줄 수 있는 '준유동성(semi-liquid)' 구조가 작동합니다. 미래의 이자를 원금에 엎어버리는 PIK 관행이 이를 덮어줍니다. 그러나 장부 가치에 불신이 스미면 단 번에 1999년 한국의 대우채 사태와 같은 <strong>펀드런</strong>이 터집니다.
            </p>
          </div>

          <div className="relative border-l-2 border-red-500/50 pl-6 pb-2">
            <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500">
              <span className="text-xs font-bold text-red-400">3</span>
            </div>
            <h3 className="text-xl font-medium text-white mb-3">[국내 뇌관] 그림자금융 시장으로의 전이 (투명성과 유동성 고갈)</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              미국의 사모신용 폭발은 단순히 한국의 증시를 폭락시키는 게 아닙니다. 이 여파는 미국 대체자산에 엄청난 돈을 넣은 한국의 <strong>비은행권(저축은행, 자산운용사, 증권사)</strong>의 대규모 손실로 연결됩니다.
              <br/><br/>신뢰를 잃은 기관들은 서로 돈을 빌려주기를 거부하며 단기 자금 시장이 순식간에 말라버립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 bg-red-500/10 border border-red-500/20 p-4 rounded-lg">
              <div className="flex-1 rounded-md p-3">
                <ShieldAlert className="h-6 w-6 text-red-500 mb-2" />
                <span className="text-sm font-bold text-red-400 block mb-1">단기 유동성 경색 경보 (BOK/KOFIA 연동)</span>
                <span className="text-xs text-slate-300">CD 91일물 금리 상승 및 회사채 신용 스프레드 폭발</span>
              </div>
              <div className="flex-1 rounded-md p-3 border-l border-red-500/20">
                <AlertTriangle className="h-6 w-6 text-yellow-500 mb-2" />
                <span className="text-sm font-bold text-yellow-400 block mb-1">부실채권 건전성 타격 (FSS 연동)</span>
                <span className="text-xs text-slate-300">PF 및 해외 대체투자 부실로 인한 비은행권 깡통대출(NPL) 폭등</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
