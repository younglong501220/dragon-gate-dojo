import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface VirtualGamepadProps {
  onKeyChange: (code: string, isPressed: boolean) => void;
  activeKeys: Record<string, boolean>;
}

export const VirtualGamepad: React.FC<VirtualGamepadProps> = ({
  onKeyChange,
  activeKeys,
}) => {
  const handlePress = (code: string) => {
    onKeyChange(code, true);
  };

  const handleRelease = (code: string) => {
    onKeyChange(code, false);
  };

  return (
    <div
      id="virtual-gamepad"
      className="w-full max-w-2xl px-4 py-3 bg-stone-900/90 border-t-2 border-stone-800 rounded-b-xl flex flex-wrap items-center justify-between gap-4 select-none touch-none"
    >
      {/* Directional Pad */}
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-400 font-mono mb-1 uppercase tracking-wider">
          方向 / 移動
        </span>
        <div className="grid grid-cols-3 gap-1.5 w-36 h-36 p-1 bg-stone-950/80 rounded-2xl border border-stone-700 shadow-inner">
          <div />
          <button
            id="btn-up"
            type="button"
            aria-label="Jump Up"
            onPointerDown={() => handlePress('ArrowUp')}
            onPointerUp={() => handleRelease('ArrowUp')}
            onPointerLeave={() => handleRelease('ArrowUp')}
            className={`flex items-center justify-center rounded-lg font-bold border transition-colors ${
              activeKeys['ArrowUp']
                ? 'bg-amber-500 border-amber-300 text-stone-950 scale-95'
                : 'bg-stone-800 hover:bg-stone-700 border-stone-600 text-amber-400'
            }`}
          >
            <ArrowUp className="w-6 h-6" />
          </button>
          <div />

          <button
            id="btn-left"
            type="button"
            aria-label="Move Left"
            onPointerDown={() => handlePress('ArrowLeft')}
            onPointerUp={() => handleRelease('ArrowLeft')}
            onPointerLeave={() => handleRelease('ArrowLeft')}
            className={`flex items-center justify-center rounded-lg font-bold border transition-colors ${
              activeKeys['ArrowLeft']
                ? 'bg-amber-500 border-amber-300 text-stone-950 scale-95'
                : 'bg-stone-800 hover:bg-stone-700 border-stone-600 text-amber-400'
            }`}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <button
            id="btn-down"
            type="button"
            aria-label="Crouch Down"
            onPointerDown={() => handlePress('ArrowDown')}
            onPointerUp={() => handleRelease('ArrowDown')}
            onPointerLeave={() => handleRelease('ArrowDown')}
            className={`flex items-center justify-center rounded-lg font-bold border transition-colors ${
              activeKeys['ArrowDown']
                ? 'bg-amber-500 border-amber-300 text-stone-950 scale-95'
                : 'bg-stone-800 hover:bg-stone-700 border-stone-600 text-amber-400'
            }`}
          >
            <ArrowDown className="w-6 h-6" />
          </button>

          <button
            id="btn-right"
            type="button"
            aria-label="Move Right"
            onPointerDown={() => handlePress('ArrowRight')}
            onPointerUp={() => handleRelease('ArrowRight')}
            onPointerLeave={() => handleRelease('ArrowRight')}
            className={`flex items-center justify-center rounded-lg font-bold border transition-colors ${
              activeKeys['ArrowRight']
                ? 'bg-amber-500 border-amber-300 text-stone-950 scale-95'
                : 'bg-stone-800 hover:bg-stone-700 border-stone-600 text-amber-400'
            }`}
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Middle Helper Quick Moves */}
      <div className="hidden sm:flex flex-col items-center justify-center gap-2">
        <span className="text-[10px] text-amber-400/80 font-mono tracking-wider">
          快速秘技
        </span>
        <div className="flex gap-2">
          <button
            id="btn-quick-flykick"
            type="button"
            onPointerDown={() => {
              handlePress('ArrowUp');
              handlePress('KeyK');
            }}
            onPointerUp={() => {
              handleRelease('ArrowUp');
              handleRelease('KeyK');
            }}
            onPointerLeave={() => {
              handleRelease('ArrowUp');
              handleRelease('KeyK');
            }}
            className="px-2.5 py-1.5 bg-red-950/80 hover:bg-red-900 border border-red-700/60 rounded-md text-[11px] text-red-300 font-bold active:scale-95"
          >
            上段飛踢
          </button>
          <button
            id="btn-quick-sweep"
            type="button"
            onPointerDown={() => {
              handlePress('ArrowDown');
              handlePress('KeyK');
            }}
            onPointerUp={() => {
              handleRelease('ArrowDown');
              handleRelease('KeyK');
            }}
            onPointerLeave={() => {
              handleRelease('ArrowDown');
              handleRelease('KeyK');
            }}
            className="px-2.5 py-1.5 bg-blue-950/80 hover:bg-blue-900 border border-blue-700/60 rounded-md text-[11px] text-blue-300 font-bold active:scale-95"
          >
            下段掃腿
          </button>
        </div>
      </div>

      {/* Action Buttons: Punch & Kick */}
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-400 font-mono mb-1 uppercase tracking-wider">
          出招 (拳 / 腿)
        </span>
        <div className="flex items-center gap-4 h-36 px-2">
          {/* Punch Button J */}
          <div className="flex flex-col items-center">
            <button
              id="btn-punch"
              type="button"
              onPointerDown={() => handlePress('KeyJ')}
              onPointerUp={() => handleRelease('KeyJ')}
              onPointerLeave={() => handleRelease('KeyJ')}
              className={`w-16 h-16 rounded-full font-black text-lg border-2 shadow-lg flex flex-col items-center justify-center transition-all ${
                activeKeys['KeyJ']
                  ? 'bg-red-600 border-red-300 text-white scale-95 ring-4 ring-red-500/50'
                  : 'bg-red-800 hover:bg-red-700 border-red-500 text-red-100'
              }`}
            >
              <span>拳</span>
              <span className="text-[10px] opacity-75 font-mono">J</span>
            </button>
          </div>

          {/* Kick Button K */}
          <div className="flex flex-col items-center">
            <button
              id="btn-kick"
              type="button"
              onPointerDown={() => handlePress('KeyK')}
              onPointerUp={() => handleRelease('KeyK')}
              onPointerLeave={() => handleRelease('KeyK')}
              className={`w-16 h-16 rounded-full font-black text-lg border-2 shadow-lg flex flex-col items-center justify-center transition-all ${
                activeKeys['KeyK']
                  ? 'bg-amber-500 border-amber-200 text-stone-950 scale-95 ring-4 ring-amber-400/50'
                  : 'bg-amber-600 hover:bg-amber-500 border-amber-400 text-stone-900'
              }`}
            >
              <span>腿</span>
              <span className="text-[10px] opacity-75 font-mono">K</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
