import React from 'react';
import { X, ShieldAlert, Award, Zap, Swords } from 'lucide-react';
import { BOSS_DATA } from '../game/constants';

interface MoveListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MoveListModal: React.FC<MoveListModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="movelist-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-stone-900 border-2 border-amber-600/80 rounded-xl p-6 text-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-950 border border-red-700 rounded-lg text-amber-400">
              <Swords className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-wide text-amber-400">
                《功夫》秘笈與三段格鬥指南
              </h2>
              <p className="text-xs text-stone-400">
                Konami 1985 Yie Ar Kung-Fu Classic Combat Manual
              </p>
            </div>
          </div>
          <button
            id="btn-close-movelist"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-4 space-y-5 text-sm">
          {/* Section 1: Three-tier combat */}
          <div>
            <h3 className="flex items-center gap-2 font-bold text-base text-amber-300 mb-2">
              <Zap className="w-4 h-4 text-amber-400" />
              三段招式判定架構
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
              <div className="p-3 bg-stone-950/80 border border-stone-700/80 rounded-lg">
                <div className="text-xs font-bold text-amber-400 mb-1">【上段攻擊】空中飛擊</div>
                <div className="text-xs text-stone-300">
                  <span className="text-white font-bold">W / ↑</span> + <span className="text-amber-300 font-bold">J</span> (高拳)
                  <br />
                  <span className="text-white font-bold">W / ↑</span> + <span className="text-amber-300 font-bold">K</span> (飛踢)
                </div>
                <p className="text-[11px] text-stone-400 mt-2">
                  威力最強（18點傷害）。能躍過地面攻擊，並制空擊墜起跳的對手！
                </p>
              </div>

              <div className="p-3 bg-stone-950/80 border border-stone-700/80 rounded-lg">
                <div className="text-xs font-bold text-emerald-400 mb-1">【中段攻擊】迅捷突刺</div>
                <div className="text-xs text-stone-300">
                  站立 + <span className="text-amber-300 font-bold">J</span> (直拳)
                  <br />
                  站立 + <span className="text-amber-300 font-bold">K</span> (側踢)
                </div>
                <p className="text-[11px] text-stone-400 mt-2">
                  出招最快。可用於打斷對手起手前搖，並正面抗衡直來直往的攻勢。
                </p>
              </div>

              <div className="p-3 bg-stone-950/80 border border-stone-700/80 rounded-lg">
                <div className="text-xs font-bold text-blue-400 mb-1">【下段攻擊】低姿破防</div>
                <div className="text-xs text-stone-300">
                  <span className="text-white font-bold">S / ↓</span> + <span className="text-amber-300 font-bold">J</span> (下拳)
                  <br />
                  <span className="text-white font-bold">S / ↓</span> + <span className="text-amber-300 font-bold">K</span> (掃堂腿)
                </div>
                <p className="text-[11px] text-stone-400 mt-2">
                  低身姿態可閃避中段火球或鏈錘，同時掃擊對手下盤，破除防守！
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Deflect mechanism */}
          <div className="p-3.5 bg-amber-950/40 border border-amber-800/60 rounded-lg">
            <h4 className="flex items-center gap-2 font-bold text-amber-300 mb-1">
              <Award className="w-4 h-4" />
              致敬精髓：空手打爆飛行道具！
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              當王（Wang）的火球或藍（Lang）的折扇朝你飛來時，除了跳躍或蹲下躲避外，只要抓準時機出拳（J）或出腿（K），
              <span className="text-amber-300 font-bold">即可在半空中將飛行道具直接擊碎</span>，同時獲得額外
              <span className="text-amber-400 font-bold"> +200 分</span>！
            </p>
          </div>

          {/* Section 3: Bosses analysis */}
          <div>
            <h3 className="flex items-center gap-2 font-bold text-base text-amber-300 mb-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              三大宗師對決攻略
            </h3>
            <div className="space-y-2.5">
              {BOSS_DATA.map((boss) => (
                <div
                  key={boss.name}
                  className="p-3 bg-stone-950/80 border border-stone-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="sm:w-1/3">
                    <div className="font-bold text-amber-400 text-sm">{boss.name}</div>
                    <div className="text-xs text-stone-400">{boss.title}</div>
                    <div className="text-[11px] text-red-400 font-mono">HP: {boss.hp}</div>
                  </div>
                  <div className="sm:w-2/3 text-xs text-stone-300">
                    <p className="mb-1 text-stone-400">{boss.desc}</p>
                    <p className="text-amber-200">
                      <span className="text-amber-400 font-bold">★ 破解之道：</span>
                      {boss.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-stone-800 flex justify-end">
          <button
            id="btn-modal-start"
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-red-700 to-amber-700 hover:from-red-600 hover:to-amber-600 text-white font-bold text-sm rounded-lg transition-transform active:scale-95 shadow-md"
          >
            我明白了，進入道場！
          </button>
        </div>
      </div>
    </div>
  );
};
