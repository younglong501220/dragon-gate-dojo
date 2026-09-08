/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Music,
  Tv,
  Gamepad2,
  BookOpen,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { GameCanvas } from './components/GameCanvas';
import { MoveListModal } from './components/MoveListModal';

export default function App() {
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(true);
  const [showGamepad, setShowGamepad] = useState<boolean>(() => {
    // Auto-enable virtual gamepad on mobile/touch screens
    return typeof window !== 'undefined' && ('ontouchstart' in window || window.innerWidth < 768);
  });
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [gameKey, setGameKey] = useState<number>(0);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col items-center justify-start p-3 sm:p-5 font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Top Header Bar */}
      <header className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-3 mb-3 border-b border-stone-800 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-900/90 border border-amber-500/80 flex items-center justify-center text-amber-300 font-black text-xl shadow-md">
            武
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-amber-400 tracking-wider flex items-center gap-2">
              功夫 Yie Ar Kung-Fu
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-normal">
                1985 Tribute
              </span>
            </h1>
            <p className="text-xs text-stone-400">
              Konami 格鬥始祖致敬版 • 三段判定 • 8-Bit 懷舊音效
            </p>
          </div>
        </div>

        {/* Toolbar controls */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {/* Sound Mute Toggle */}
          <button
            id="btn-toggle-sound"
            type="button"
            onClick={() => setSoundMuted(!soundMuted)}
            title={soundMuted ? '取消靜音 (Unmute)' : '靜音 (Mute)'}
            aria-label="Toggle Sound"
            className={`p-2 rounded-lg border transition-colors ${
              soundMuted
                ? 'bg-stone-800 border-stone-700 text-stone-500'
                : 'bg-stone-800 hover:bg-stone-700 border-amber-500/40 text-amber-400'
            }`}
          >
            {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Chiptune BGM Toggle */}
          <button
            id="btn-toggle-bgm"
            type="button"
            onClick={() => setBgmEnabled(!bgmEnabled)}
            title={bgmEnabled ? '關閉 8-bit 背景音樂' : '開啟 8-bit 背景音樂'}
            aria-label="Toggle BGM"
            className={`p-2 rounded-lg border transition-colors ${
              !bgmEnabled
                ? 'bg-stone-800 border-stone-700 text-stone-500'
                : 'bg-stone-800 hover:bg-stone-700 border-amber-500/40 text-amber-400'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          {/* CRT scanline filter toggle */}
          <button
            id="btn-toggle-crt"
            type="button"
            onClick={() => setCrtEnabled(!crtEnabled)}
            title={crtEnabled ? '關閉 CRT 掃描線濾鏡' : '開啟 CRT 掃描線濾鏡'}
            aria-label="Toggle CRT filter"
            className={`p-2 rounded-lg border transition-colors ${
              crtEnabled
                ? 'bg-amber-950/60 border-amber-500/70 text-amber-300'
                : 'bg-stone-800 border-stone-700 text-stone-500'
            }`}
          >
            <Tv className="w-4 h-4" />
          </button>

          {/* Virtual Gamepad Toggle */}
          <button
            id="btn-toggle-gamepad"
            type="button"
            onClick={() => setShowGamepad(!showGamepad)}
            title={showGamepad ? '隱藏觸控手把' : '顯示虛擬手把'}
            aria-label="Toggle Virtual Gamepad"
            className={`p-2 rounded-lg border transition-colors ${
              showGamepad
                ? 'bg-amber-950/60 border-amber-500/70 text-amber-300'
                : 'bg-stone-800 border-stone-700 text-stone-500'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
          </button>

          {/* Move List / Manual */}
          <button
            id="btn-open-movelist"
            type="button"
            onClick={() => setIsHelpOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 border border-stone-600 rounded-lg text-xs font-bold text-stone-200 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>招式秘笈</span>
          </button>

          {/* Reset Game */}
          <button
            id="btn-reset-match"
            type="button"
            onClick={() => setGameKey((k) => k + 1)}
            title="重新開始遊戲"
            aria-label="Restart Match"
            className="p-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-lg text-stone-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Arcade Stage */}
      <main className="w-full flex flex-col items-center">
        <GameCanvas
          key={gameKey}
          crtEnabled={crtEnabled}
          soundMuted={soundMuted}
          bgmEnabled={bgmEnabled}
          showGamepad={showGamepad}
          onOpenHelp={() => setIsHelpOpen(true)}
        />

        {/* Operating Instructions & Move Guide Panel */}
        <section
          id="instructions-panel"
          className="w-full max-w-4xl mt-3 p-4 bg-stone-900/80 border border-stone-800 rounded-xl text-stone-300 text-xs shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-3">
            <h2 className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              【道場操作指南】
            </h2>
            <span className="text-[11px] text-stone-400 font-mono">
              點擊畫面或按任意鍵即可啟動 8-bit 音效
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed font-mono">
            <div className="space-y-1.5 bg-stone-950/60 p-3 rounded-lg border border-stone-800/80">
              <div>
                <span className="text-stone-400">移動：</span>
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  A
                </kbd>{' '}
                /{' '}
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  D
                </kbd>{' '}
                或{' '}
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  ←
                </kbd>{' '}
                /{' '}
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  →
                </kbd>
              </div>
              <div>
                <span className="text-stone-400">跳躍：</span>
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  W
                </kbd>{' '}
                或{' '}
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  ↑
                </kbd>
                　|　
                <span className="text-stone-400">蹲下：</span>
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  S
                </kbd>{' '}
                或{' '}
                <kbd className="px-1.5 py-0.5 bg-stone-800 border border-stone-600 rounded text-amber-300 font-bold text-[11px]">
                  ↓
                </kbd>
              </div>
              <div>
                <span className="text-stone-400">攻擊：</span>
                <kbd className="px-1.5 py-0.5 bg-red-950 border border-red-700 rounded text-red-200 font-bold text-[11px]">
                  J
                </kbd>{' '}
                拳法（上/中/下段）　|　
                <kbd className="px-1.5 py-0.5 bg-amber-950 border border-amber-700 rounded text-amber-200 font-bold text-[11px]">
                  K
                </kbd>{' '}
                踢腿（飛踢/側踢/掃堂腿）
              </div>
            </div>

            <div className="space-y-1 bg-stone-950/60 p-3 rounded-lg border border-stone-800/80 font-sans">
              <div className="text-amber-400 font-bold text-[11px] mb-1">
                ★ 招式組合與判定核心：
              </div>
              <div className="text-stone-300 text-[11px]">
                • <strong className="text-amber-300">上段飛擊</strong>：跳躍中按 J 或 K，可施展凌空飛踢制空！
              </div>
              <div className="text-stone-300 text-[11px]">
                • <strong className="text-amber-300">中段突刺</strong>：站立直接出拳或出腿，出招迅捷。
              </div>
              <div className="text-stone-300 text-[11px]">
                • <strong className="text-amber-300">下段掃腿</strong>：按住蹲下（S）+ K，能低身避開中段投射物並掃倒對手！
              </div>
              <div className="text-emerald-400 text-[11px] font-semibold mt-1">
                • <strong className="text-emerald-300">空手反制</strong>：對手扔來的火球或折扇，可用拳腳直接打爆（+200分）！
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Move List Modal */}
      <MoveListModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}
