import React from 'react';
import { chapterMeta } from '../data/chapter10.ts';
import { MountainHeroSvg } from './svg/MountainHeroSvg.tsx';
import { ArrowDownRight, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative pt-12 pb-20 overflow-hidden bg-slate-950">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-medium tracking-wide">
                <span>{chapterMeta.chapterNumber}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-100 tracking-tight leading-tight">
                登山求援與應變
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-200 tracking-tight leading-snug">
                {chapterMeta.heroHeadline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {chapterMeta.heroSubline}
            </p>

            {/* 作者與更新日期 */}
            <div className="text-sm text-slate-300">
              <p className="mb-2">林裕彥（亞馬遜國家山岳協會領隊）整理｜更新日期：<time dateTime="2026-12-13">2026-12-13</time></p>
              <details className="border border-slate-800 rounded-xl bg-slate-900/60 px-4 py-3">
                <summary className="cursor-pointer font-semibold text-amber-400">作者經歷與資格</summary>
                <div className="mt-3 space-y-2 leading-relaxed">
                  <p>本專區由亞馬遜國家山岳協會領隊林裕彥整理。</p>
                  <p>林裕彥擁有超過 10 年的登山帶隊經驗，帶隊路線涵蓋入門百岳、進階百岳、百岳長程縱走，以及多條高難度極端路線與探勘路線，個人百岳不重複完登次數達 3 次。</p>
                  <p>專業資格與訓練包括：</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。</li>
                    <li>基本救命術（BLS）：中華民國紅十字會訓練認證。</li>
                    <li>野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</li>
                  </ul>
                  <p>本專區內容結合多年實際帶隊經驗、山域安全管理、路線實務與專業訓練，提供登山知識、風險辨識及安全管理等資訊，作為山友規劃行程與提升登山能力的參考。</p>
                </div>
              </details>
            </div>

            {/* Core Philosophy Highlight Badge */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-300">本章核心思維</p>
                <p className="text-sm text-slate-300 mt-0.5">{chapterMeta.fullPhilosophy}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#core-concept"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm sm:text-base transition-all shadow-lg shadow-sky-500/20 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <span>{chapterMeta.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#one-page-checklist"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm sm:text-base transition-all focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                <span>{chapterMeta.secondaryCta}</span>
              </a>
            </div>

            {/* 3 Value Pillars */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>現場安全第一</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>10項完整通報</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>領隊5維管理</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-slate-950">
              <MountainHeroSvg className="w-full h-auto" />
            </div>
            <div className="mt-3 text-center text-xs text-slate-400">
              圖示：搜救直升機、高軌道衛星連線與山難座標定位示意
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
