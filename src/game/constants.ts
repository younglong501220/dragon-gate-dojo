import { BossData } from '../types';

export const CANVAS_WIDTH = 640;
export const CANVAS_HEIGHT = 400;
export const GROUND_Y = 320;

export const BOSS_DATA: BossData[] = [
  {
    name: "WANG (王)",
    title: "STAGE 1 - 火之拳師",
    stageNumber: 1,
    color: "#e67e22",
    skin: "#ffd1a4",
    pantsColor: "#8b2500",
    hp: 100,
    special: "fireball",
    desc: "小心他口吐的烈焰！跳躍或低姿態可躲避中段火球。",
    tip: "下蹲出腿（S + K）可躲避火球並痛擊下盤，或於空中施展飛踢！"
  },
  {
    name: "LANG (藍)",
    title: "STAGE 2 - 飛天神扇娘",
    stageNumber: 2,
    color: "#ff69b4",
    skin: "#ffe0bd",
    pantsColor: "#6c3483",
    hp: 120,
    special: "fan",
    desc: "敏捷的飛天神扇娘！會投擲摺扇並在空中高速飛躍突襲。",
    tip: "折扇飛來時，可精準揮拳將其擊爆（+200分）！趁其落地發動突擊。"
  },
  {
    name: "CHEN (陳)",
    title: "STAGE 3 - 鎖鏈巨漢",
    stageNumber: 3,
    color: "#27ae60",
    skin: "#f3c299",
    pantsColor: "#1a252f",
    hp: 150,
    special: "chain",
    desc: "身軀龐大、手持重型流星鏈錘，攻擊距離極遠！",
    tip: "觀察鐵鏈甩動前搖，起跳越過鏈錘，給予致命上段飛踢！"
  }
];
