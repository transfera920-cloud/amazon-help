import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山求援是事故管理的開始：先確認現場安全，通報給座標與詳細狀況，等待時防失溫。走不動原因不明皆以高山症論定，立即啟動專業救援並評估下撤，不要等患者同意才報。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手先記：119 或 112、GPS 座標、人數傷勢天候、留守人同步。</li>
<li>按下求援最卡的是患者不願意與領隊誤判，領隊公權力決定。</li>
<li>等待救援可能已經拆隊，分工與回報節奏先講清楚。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：患者不願意，也要報</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">患者不願意、領隊誤判</h4><p className="text-sm text-slate-300 leading-relaxed">真正按下求援那一刻，現場最卡的是患者不願意、領隊誤判。領隊也會誤判，所以規則先定：走不動原因不明立即救援，不等患者點頭。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">座標與詳細狀況</h4><p className="text-sm text-slate-300 leading-relaxed">通報救援單位最需要座標與詳細狀況，隊伍最常漏講的也是這兩樣。WGS84 經緯度、人數、傷勢、意識、天候、裝備糧食，一次講齊。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">等待時可能已拆隊</h4><p className="text-sm text-slate-300 leading-relaxed">等待救援最難管的是隊伍可能已經拆隊：一隊陪患者、一隊下撤求援或取水。誰留、誰走、何時回報，出發前就分工。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'登山發生事故時，第一時間該打 119 還是 112？',a:<>有訊號打 119 通報消防救援；無一般訊號時試 112 緊急電話。同時通知留守人同步座標與狀況。延伸閱讀：<a className={linkCls} href="/chapter23/">登山留守人</a>。</>},
{q:'手機沒有訊號時，還能怎麼求援？',a:<>試 112、移動到稜線高處、衛星通訊設備、無線電。衛星設備定時回報，狀況時立即傳座標。延伸閱讀：<a className={linkCls} href="/chapter12/">導航與地圖進階</a>。</>},
{q:'山難通報一定要提供 GPS 座標嗎？',a:<>要。座標與詳細狀況是救援最需要的，也是隊伍最常漏講的。WGS84 經緯度加人數、傷勢、意識、天候一次講齊。</>},
{q:'傷患不能走路時，應該背他下山嗎？',a:<>不要盲目背負移動。走不動原因不明以高山症論定，立即啟動專業救援並評估下撤，等待時防失溫。延伸閱讀：<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>、<a className={linkCls} href="/chapter42/">失溫處置</a>。</>},
{q:'等待救援時，如何避免失溫？',a:<>避風、保暖、隔絕地面寒氣、換乾衣，必要時生火備援，帳篷內絕不點火。延伸閱讀：<a className={linkCls} href="/chapter35/">登山野外生火教學</a>。</>},
{q:'無線電 145.0MHz 可以直接呼叫消防隊嗎？',a:<>業餘無線電緊急救難呼叫頻率為 145.0MHz，但能否接通取決於地形、設備與現場條件，不能取代 119、112 或衛星求援。無線電主要用於隊伍內部通聯。</>},
{q:'衛星通訊設備值得帶嗎？',a:<>高山行程值得。定時、到營地、有狀況都回報留守人，無訊號山區是唯一通報管道。</>},
{q:'患者不願意求援怎麼辦？',a:<>領隊公權力決定。患者不願意與領隊誤判是最常見卡點，規則先定就不必現場爭論。延伸閱讀：<a className={linkCls} href="/chapter08/">登山隊伍管理</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山求援常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括消防署山域救援資訊、國家公園署入園規定、警政署入山申請與中央氣象署氣象預報。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter11/">登山緊急應變與野外求生</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>、<a className={linkCls} href="/chapter42/">失溫處置</a>。</p>
</div>
</div>
</section>);
