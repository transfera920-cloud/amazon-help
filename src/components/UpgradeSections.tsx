import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽：事故發生後 60 秒</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">停止移動確認現場安全，檢查意識與呼吸，大出血直接加壓，保暖防失溫，撥打 119、112 或衛星 SOS，提供座標與傷勢，原地待援定時回報。登山安全不是比誰反應快，而是不要讓錯誤決策持續擴大。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>現場存活：及早發現、及早決策，不要等失去意識才求援。</li>
<li>急救處置：不要在不了解狀況下貿然處置，有時候不處置才是最好的處置。</li>
<li>迷路應變：停止移動，先確認位置，不要下切溪谷。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：及早發現，及早決策</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">及早發現異常</h4><p className="text-sm text-slate-300 leading-relaxed">真正決定存活機會的不是救援技術，是有沒有在惡化之前發現問題。不要把體力不支當疲累、異常疼痛當忍一下、隊員說沒事就忽略客觀症狀。必要時及早通報 119 爭取時間。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">不了解就不要貿然處置</h4><p className="text-sm text-slate-300 leading-relaxed">最常做錯的是不了解狀況急著處置，或有證照急著想處置。意識不清不要餵水餵食、懷疑嚴重傷病不要讓患者繼續走、不要隨意給藥。先確認意識呼吸與重大危險徵象，分工通報，依受訓能力施救。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">迷路先停止前進</h4><p className="text-sm text-slate-300 leading-relaxed">迷路第一個動作是停止前進，不是繼續走也不是急著找路。確認 GPS 與地形、回顧最後正確位置、評估原路返回，無法確認就聯絡留守人或 119。不要切捷徑、下切溪谷。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'山難發生後，第一時間該做什麼？',a:<>停止移動確認安全，檢查意識呼吸，大出血加壓，保暖防失溫，通報 119 或衛星 SOS 給座標。通報範例見<a className={linkCls} href="/chapter10/">登山求援與應變</a>。</>},
{q:'迷路時可以下切溪谷找路嗎？',a:<>不可以。溪谷有瀑布峽谷濕滑岩壁，下切容易卡住。停止移動確認位置，必要時原地待援。延伸閱讀：<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</>},
{q:'失溫時可以喝酒取暖嗎？',a:<>不可以，酒精加速體熱散失。防風、換濕衣、睡袋包覆，意識清醒能吞嚥才給熱飲，不要搓揉四肢。延伸閱讀：<a className={linkCls} href="/chapter42/">失溫處置</a>。</>},
{q:'被蛇咬可以切開傷口吸毒血嗎？',a:<>不可以。不要切開、吸吮、冰敷、止血帶，患肢低於心臟，減少移動立即就醫。延伸閱讀：<a className={linkCls} href="/chapter39/">野生動物與毒植物</a>。</>},
{q:'遇到台灣黑熊應該跑嗎？',a:<>不要跑、不要裝死、不要爬樹。保持冷靜拉開距離、成群、食物垃圾密封。延伸閱讀：<a className={linkCls} href="/chapter39/">野生動物與毒植物</a>。</>},
{q:'虎頭蜂攻擊時應該原地不動嗎？',a:<>不要。遮住頭頸快速離開，不要蹲下、不要跳水。呼吸困難臉腫全身蕁麻疹視為過敏性休克立即求援。</>},
{q:'傷患不能走時，應該背他下山嗎？',a:<>不要盲目背負。走不動原因不明以高山症論定立即救援並評估下撤，等待防失溫。延伸閱讀：<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>。</>},
{q:'什麼情況下應該停止行程、原地待援？',a:<>隊員異常、迷路無法確認路線、天候系統性變壞、逾折返點。及早發現、及早決策，不要讓錯誤擴大。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山緊急應變常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括消防署山域救援資訊、國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與疾管署資訊。急救內容為教學整理，不能取代專業醫療，嚴重傷病立即求援就醫。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter09/">登山風險管理</a>、<a className={linkCls} href="/chapter10/">登山求援與應變</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter42/">失溫處置</a>。</p>
</div>
</div>
</section>);
