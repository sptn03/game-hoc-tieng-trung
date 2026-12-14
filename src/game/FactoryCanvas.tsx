import React, { useEffect, useRef } from 'react';
import { ALARMS } from '../data/factoryCurriculum';
import { AlarmTypeId, MachineStageId, SupplyItemId } from '../types/factory';

export type CarryItemKind =
  | 'pcb_blank'     // 🟩 Mạch trắng (Kho)
  | 'pcb_printed'   // ⬜ Đã in kem thiếc (Printer)
  | 'pcb_mounted'   // 🟨 Đã gắn chip (Mounter)
  | 'pcb_reflowed'  // 🟧 Đã qua lò hàn (Reflow)
  | 'smt_ok'        // ✅ Hàng đạt SMT (AOI) -> 35¥
  | 'assy_done'     // 📱 Đã lắp vỏ (ASSY)
  | 'te_pass'       // 💎 Đạt Test TE (TE Fixture) -> 65¥
  | 'fqc_pass'      // 👑 Thành phẩm FQC (FQC Bench) -> 95¥
  | 'feeder_reel'   // 🎞️ Cuộn Feeder
  | 'solder_paste'  // 🧪 Kem thiếc
  | 'smt_tool'      // 🔧 Đồ sửa SMT
  | 'te_probe';     // 📟 Kim đo TE

export interface CarriedStack {
  id: CarryItemKind;
  icon: string;
  hanzi: string;
  nameVi: string;
  count: number;
  maxStack: number;
}

export type StationId = 'printer' | 'mounter' | 'reflow' | 'aoi' | 'assy' | 'te' | 'fqc';

export interface StageStation {
  id: StationId;
  sprite: FactorySpriteKey;
  zone: 1 | 2;
  x: number;
  y: number;
  drawW: number;
  drawH: number;
  labelVi: string;
  hanzi: string;
  unlocked: boolean;
  unlockCost: number;
  accepts: CarryItemKind;
  produces: { id: CarryItemKind; icon: string; hanzi: string; nameVi: string };
  inputQueue: number;
  processing: boolean;
  processProgress: number;
  processDuration: number;
  outputCount: number;
  alarm: AlarmTypeId | null;
}

export interface Waypoint {
  x: number;
  y: number;
}

export interface AIWorker {
  id: string;
  nameVi: string;
  nameZh: string;
  spriteKey: 'worker_material' | 'worker_smt' | 'worker_qc' | 'worker_te';
  role: 'material' | 'smt' | 'qc' | 'te';
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  waypoints?: Waypoint[];
  facing: number;
  walkPhase: number;
  carried: CarriedStack | null;
  taskPhase: 'idle' | 'pickup' | 'deliver' | 'repair_pickup' | 'repair_fix';
  fromStation: StationId | null;
  toStation: StationId | 'ship' | null;
}

export interface CashBundle {
  id: string;
  x: number;
  y: number;
  amount: number;
  age: number;
}

export interface FloatText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  age: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  shape: 'circle' | 'rect';
}

export interface FactoryWorldRef {
  mode: 'career' | 'founder';
  player: {
    x: number;
    y: number;
    targetX: number | null;
    targetY: number | null;
    waypoints?: Waypoint[];
    facing: number;
    walkPhase: number;
    carried: CarriedStack | null;
    standZoneId: string | null;
    standProgress: number;
    zoneTriggered: boolean;
    interactCooldown: number;
    emote: { text: string; timer: number } | null;
  };
  stations: StageStation[];
  autoBeltSMT: boolean;  // Connects Printer -> Mounter -> Reflow -> AOI using conveyor_seg.png!
  autoBeltFATP: boolean; // Connects ASSY -> TE -> FQC -> Packing using conveyor_seg.png!
  workers: AIWorker[];
  cashBundles: CashBundle[];
  floatTexts: FloatText[];
  particles: Particle[];
  screenShake: number;
  bossQuote: { zh: string; timer: number };
  beltOffset: number;
  speedMult: number;
  money: number;
  hidePinyin: boolean;
  hideIcons: boolean;
  unlockedUpgrades: string[];
  containerFill: number;
  factoryTier: 1 | 2 | 3;
  rushOrderActive: boolean;
  kanban: {
    rankCode: string;
    rankZh: string;
    producedOk: number;
    targetQty: number;
    yieldPct: number;
  };
}

export interface FactoryZone {
  id: string;
  x: number;
  y: number;
  radius: number;
  label: string;
  hanzi: string;
  icon: string;
  kind:
    | 'pickup'
    | 'trash'
    | 'ship'
    | 'office'
    | 'upgrades'
    | 'canteen'
    | 'container'
    | 'build_station'
    | 'build_belt_smt'
    | 'build_belt_fatp';
  itemId?: CarryItemKind;
  stationId?: StationId;
  cost?: number;
}

export const FAC_W = 1600;
export const FAC_H = 820;
const TILE = 48;

// ========== REAL WALL COLLISION & DOORWAY PATHFINDING ==========
const WALL_RECTS = [
  // Vertical wall between Room 1 (Warehouse) & Room 2 (Office)
  { x1: 734, y1: 96, x2: 754, y2: 262 },
  // Vertical wall between Main Factory (x=1266) & Right Wing (Canteen/Yard) — Door A (y=318..422), Door B (y=560..664)
  { x1: 1262, y1: 96, x2: 1280, y2: 320 },
  { x1: 1262, y1: 420, x2: 1280, y2: 562 },
  { x1: 1262, y1: 662, x2: 1280, y2: 806 },
  // Horizontal Wall 1 (y=252..264) with Door 1 (220..330) & Door 2 (815..925)
  { x1: 48, y1: 248, x2: 222, y2: 266 },
  { x1: 328, y1: 248, x2: 817, y2: 266 },
  { x1: 923, y1: 248, x2: 1272, y2: 266 },
  // Horizontal Wall 2 (y=480..492) with Door 3 (250..370) & Door 4 (995..1115) & Right Wing Wall (1272..1552)
  { x1: 48, y1: 476, x2: 252, y2: 494 },
  { x1: 368, y1: 476, x2: 997, y2: 494 },
  { x1: 1113, y1: 476, x2: 1552, y2: 494 },
];

function isBlockedByWall(x: number, y: number, pad = 10): boolean {
  for (const r of WALL_RECTS) {
    if (x + pad > r.x1 && x - pad < r.x2 && y + pad > r.y1 && y - pad < r.y2) {
      return true;
    }
  }
  return false;
}

function getRoomId(x: number, y: number): 'warehouse' | 'office' | 'smt' | 'fatp' | 'canteen' | 'yard' {
  if (x > 1271) return y < 486 ? 'canteen' : 'yard';
  if (y < 258) return x < 744 ? 'warehouse' : 'office';
  if (y < 486) return 'smt';
  return 'fatp';
}

function buildFactoryPath(fromX: number, fromY: number, toX: number, toY: number): Waypoint[] {
  const r1 = getRoomId(fromX, fromY);
  const r2 = getRoomId(toX, toY);
  if (r1 === r2) return [{ x: toX, y: toY }];

  const pts: Waypoint[] = [];
  let curRoom = r1;
  let curX = fromX;

  // Step 0: Leave right wing (canteen -> smt, yard -> fatp)
  if (curRoom === 'canteen') {
    pts.push({ x: 1296, y: 370 }, { x: 1244, y: 370 });
    curRoom = 'smt';
    curX = 1244;
  } else if (curRoom === 'yard') {
    pts.push({ x: 1296, y: 612 }, { x: 1244, y: 612 });
    curRoom = 'fatp';
    curX = 1244;
  }

  // Step 1: Leave top room into SMT hall
  if (curRoom === 'warehouse') {
    pts.push({ x: 275, y: 232 }, { x: 275, y: 282 });
    curRoom = 'smt';
    curX = 275;
  } else if (curRoom === 'office') {
    pts.push({ x: 870, y: 232 }, { x: 870, y: 282 });
    curRoom = 'smt';
    curX = 870;
  }

  // Step 2: Leave bottom room (FATP) into SMT hall if needed
  if (curRoom === 'fatp' && r2 !== 'fatp' && r2 !== 'yard') {
    const doorX = Math.abs(curX - 310) <= Math.abs(curX - 1055) ? 310 : 1055;
    pts.push({ x: doorX, y: 508 }, { x: doorX, y: 458 });
    curRoom = 'smt';
    curX = doorX;
  }

  // Step 3: Enter destination room
  if (r2 === 'warehouse') {
    pts.push({ x: 275, y: 282 }, { x: 275, y: 232 });
  } else if (r2 === 'office') {
    pts.push({ x: 870, y: 282 }, { x: 870, y: 232 });
  } else if (r2 === 'canteen') {
    pts.push({ x: 1244, y: 370 }, { x: 1296, y: 370 });
  } else if (r2 === 'fatp') {
    const doorX = Math.abs(toX - 310) <= Math.abs(toX - 1055) ? 310 : 1055;
    pts.push({ x: doorX, y: 458 }, { x: doorX, y: 508 });
  } else if (r2 === 'yard') {
    if (curRoom !== 'fatp') {
      pts.push({ x: 1055, y: 458 }, { x: 1055, y: 508 });
    }
    pts.push({ x: 1244, y: 612 }, { x: 1296, y: 612 });
  }

  pts.push({ x: toX, y: toY });
  return pts;
}

export const FACTORY_SPRITE_KEYS = [
  'player',
  'player_work',
  'worker_material',
  'worker_smt',
  'worker_qc',
  'worker_qc_sit',
  'worker_te',
  'worker_te_sit',
  'worker_assy_sit',
  'director',
  'director_sit',
  'client_vip',
  'char_warehouse',
  'char_iqc',
  'char_leader',
  'char_chef',
  'char_security',
  'char_pe',
  'char_me',
  'char_ie',
  'char_pmc',
  'char_oqc',
  'm_loader',
  'm_printer',
  'm_mounter',
  'mach_mounter_pro',
  'mach_spi',
  'mach_laser_mark',
  'mach_xray',
  'mach_robot_screw',
  'mach_rf_shield',
  'mach_wave_solder',
  'mach_pcb_washer',
  'm_reflow',
  'm_aoi',
  'mach_unloader',
  'mach_agv_robot',
  'conveyor_seg',
  'm_assy',
  'm_te_fixture',
  'mach_ict_tester',
  'mach_aging_rack',
  'm_fqc_bench',
  'm_packing',
  'mach_auto_pack',
  'p_shelf_smd',
  'p_iqc_desk',
  'p_office_desk',
  'item_pcb_blank',
  'item_pcb_paste',
  'item_pcba_chip',
  'item_phone_main',
  'item_smartwatch',
  'item_carton_ok',
  'item_feeder_reel',
  'item_solder_jar',
  'item_stencil',
  'item_bin_ok',
  'item_bin_ng',
  'prop_air_shower',
  'prop_esd_gate',
  'prop_locker_esd',
  'prop_trolley_esd',
  'prop_forklift',
  'prop_pallet_raw',
  'prop_kanban_tv',
  'prop_whiteboard',
  'prop_meeting_table',
  'prop_server_mes',
  'prop_tool_cabinet',
  'prop_solder_iron',
  'prop_microscope',
  'prop_fire_ext',
  'prop_ac_unit',
  'life_canteen_counter',
  'life_canteen_table',
  'life_vending',
  'life_water_dispenser',
  'life_coffee_bar',
  'life_sofa_rest',
  'life_bunk_bed',
  'life_plant_large',
  'life_trash_sort',
  'life_notice_board',
  'ext_factory_gate',
  'ext_guard_booth',
  'ext_truck_container',
  'ext_van_delivery',
  'ext_parking_moto',
  'ext_flag_pole',
  'ext_tree_outdoor',
  'ext_sign_esd',
  'ext_trophy_gold',
  'ext_cash_stack',
  'ext_alert_siren',
] as const;

const CARRY_ITEM_SPRITE: Partial<Record<CarryItemKind, FactorySpriteKey>> = {
  pcb_blank: 'item_pcb_blank',
  pcb_printed: 'item_pcb_paste',
  pcb_mounted: 'item_pcba_chip',
  pcb_reflowed: 'item_pcba_chip',
  smt_ok: 'item_pcba_chip',
  assy_done: 'item_phone_main',
  te_pass: 'item_smartwatch',
  fqc_pass: 'item_carton_ok',
  feeder_reel: 'item_feeder_reel',
  solder_paste: 'item_solder_jar',
  smt_tool: 'item_stencil',
  te_probe: 'item_bin_ok',
};

export type FactorySpriteKey = (typeof FACTORY_SPRITE_KEYS)[number];
const spriteCache: Partial<Record<FactorySpriteKey, HTMLImageElement>> = {};

function preloadAllFactorySprites() {
  if (typeof window === 'undefined') return;
  for (const key of FACTORY_SPRITE_KEYS) {
    if (!spriteCache[key]) {
      const img = new Image();
      img.src = `/sprites/factory/${key}.png`;
      spriteCache[key] = img;
    }
  }
}

export const INITIAL_STATIONS: StageStation[] = [
  // === ZONE 1: SMT LINE (Row 1, y=355) ===
  {
    id: 'printer',
    sprite: 'm_printer',
    zone: 1,
    x: 330,
    y: 355,
    drawW: 112,
    drawH: 128,
    labelVi: 'In Thiếc',
    hanzi: '锡膏印刷机',
    unlocked: true,
    unlockCost: 45,
    accepts: 'pcb_blank',
    produces: { id: 'pcb_printed', icon: '⬜', hanzi: '已印锡膏', nameVi: 'Mạch in thiếc' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.5,
    outputCount: 0,
    alarm: null,
  },
  {
    id: 'mounter',
    sprite: 'm_mounter',
    zone: 1,
    x: 560,
    y: 355,
    drawW: 118,
    drawH: 134,
    labelVi: 'Gắn Chip SMT',
    hanzi: '高速贴片机',
    unlocked: true,
    unlockCost: 65,
    accepts: 'pcb_printed',
    produces: { id: 'pcb_mounted', icon: '🟨', hanzi: '已贴片', nameVi: 'Mạch gắn chip' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.8,
    outputCount: 0,
    alarm: null,
  },
  {
    id: 'reflow',
    sprite: 'm_reflow',
    zone: 1,
    x: 810,
    y: 365,
    drawW: 176,
    drawH: 78,
    labelVi: 'Lò Hàn 8 Vùng',
    hanzi: '回流焊',
    unlocked: true,
    unlockCost: 75,
    accepts: 'pcb_mounted',
    produces: { id: 'pcb_reflowed', icon: '🟧', hanzi: '已过炉', nameVi: 'Mạch đã hàn' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.8,
    outputCount: 0,
    alarm: null,
  },
  {
    id: 'aoi',
    sprite: 'm_aoi',
    zone: 1,
    x: 1055,
    y: 355,
    drawW: 114,
    drawH: 124,
    labelVi: 'Soi AOI',
    hanzi: 'AOI检测',
    unlocked: true,
    unlockCost: 90,
    accepts: 'pcb_reflowed',
    produces: { id: 'smt_ok', icon: '✅', hanzi: 'SMT良品', nameVi: 'Mạch OK (SMT)' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.5,
    outputCount: 0,
    alarm: null,
  },

  // === ZONE 2: ASSY + TE TEST + FQC (Row 2, y=580 — Unlockable on floor!) ===
  {
    id: 'assy',
    sprite: 'm_assy',
    zone: 2,
    x: 330,
    y: 585,
    drawW: 102,
    drawH: 138,
    labelVi: 'Lắp Ráp Vỏ',
    hanzi: '组装工位',
    unlocked: false,
    unlockCost: 85,
    accepts: 'smt_ok',
    produces: { id: 'assy_done', icon: '📱', hanzi: '整机组装', nameVi: 'Máy đã lắp vỏ' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.8,
    outputCount: 0,
    alarm: null,
  },
  {
    id: 'te',
    sprite: 'm_te_fixture',
    zone: 2,
    x: 590,
    y: 585,
    drawW: 128,
    drawH: 128,
    labelVi: 'Test TE',
    hanzi: 'TE测试治具',
    unlocked: false,
    unlockCost: 130,
    accepts: 'assy_done',
    produces: { id: 'te_pass', icon: '💎', hanzi: 'TE测试良品', nameVi: 'Đạt Test TE' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.8,
    outputCount: 0,
    alarm: null,
  },
  {
    id: 'fqc',
    sprite: 'm_fqc_bench',
    zone: 2,
    x: 845,
    y: 585,
    drawW: 118,
    drawH: 132,
    labelVi: 'Soi FQC',
    hanzi: 'FQC品检台',
    unlocked: false,
    unlockCost: 170,
    accepts: 'te_pass',
    produces: { id: 'fqc_pass', icon: '👑', hanzi: '包装成品', nameVi: 'Thành phẩm VIP' },
    inputQueue: 0,
    processing: false,
    processProgress: 0,
    processDuration: 1.5,
    outputCount: 0,
    alarm: null,
  },
];

export function spawnParticles(
  W: FactoryWorldRef,
  x: number,
  y: number,
  count: number,
  colors: string[],
  speed = 95,
  shape: 'circle' | 'rect' = 'circle'
) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = (0.35 + Math.random() * 0.85) * speed;
    W.particles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 24,
      size: 3 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: 0.45 + Math.random() * 0.4,
      shape,
    });
  }
}

export function getActiveZones(W: FactoryWorldRef): FactoryZone[] {
  const zones: FactoryZone[] = [
    // Warehouse & IQC Pickup Pads (Top-Left)
    { id: 'sup_pcb', x: 130, y: 210, radius: 36, label: 'Mạch PCB', hanzi: 'PCB空板', icon: '🟩', kind: 'pickup', itemId: 'pcb_blank' },
    { id: 'sup_solder', x: 220, y: 210, radius: 32, label: 'Kem thiếc', hanzi: '锡膏', icon: '🧪', kind: 'pickup', itemId: 'solder_paste' },
    { id: 'sup_feeder', x: 306, y: 210, radius: 32, label: 'Feeder', hanzi: '飞达料盘', icon: '🎞️', kind: 'pickup', itemId: 'feeder_reel' },
    { id: 'sup_tool', x: 392, y: 210, radius: 32, label: 'Đồ SMT', hanzi: '维修工具', icon: '🔧', kind: 'pickup', itemId: 'smt_tool' },
    { id: 'sup_probe', x: 478, y: 210, radius: 32, label: 'Kim TE', hanzi: '校准探针', icon: '📟', kind: 'pickup', itemId: 'te_probe' },
    { id: 'sup_trash', x: 560, y: 210, radius: 28, label: 'Cất đồ', hanzi: '放回', icon: '🗑️', kind: 'trash' },
    // Office & Contracts (Top-Right)
    { id: 'zone_office', x: 870, y: 204, radius: 40, label: 'Hợp Đồng', hanzi: '签合同', icon: '📄', kind: 'office' },
    { id: 'zone_upgrades', x: 974, y: 204, radius: 40, label: 'Nâng Cấp', hanzi: '升级/招聘', icon: '⚙️', kind: 'upgrades' },
    // Packing & Shipping Pallet (Bottom-Right of Main Hall)
    { id: 'zone_ship', x: 1145, y: 585, radius: 54, label: 'Xuất Hàng', hanzi: '包装出货', icon: '📦', kind: 'ship' },
    // Canteen Lunch Counter (Room 5: Canteen & Dormitory)
    { id: 'zone_canteen', x: 1378, y: 292, radius: 38, label: 'Ăn Cơm', hanzi: '食堂打饭', icon: '🍱', kind: 'canteen' },
    // Container Customs Export Pad (Khu 6: Shipping Yard)
    {
      id: 'zone_container',
      x: 1396,
      y: 634,
      radius: 46,
      label: W.containerFill >= 6 ? 'XUẤT CỔNG!' : `Container ${W.containerFill}/6`,
      hanzi: W.containerFill >= 6 ? '集装箱发车!' : '集装箱装柜',
      icon: '🚚',
      kind: 'container',
    },
  ];

  // Build Pads for locked stations (In Founder Mode, you buy every single machine 1-by-1!)
  if (W.mode === 'founder') {
    for (const st of W.stations) {
      if (!st.unlocked) {
        zones.push({
          id: `build_${st.id}`,
          x: st.x,
          y: st.y,
          radius: 52,
          label: `Mua ${st.labelVi}`,
          hanzi: st.hanzi,
          icon: st.produces.icon,
          kind: 'build_station',
          stationId: st.id,
          cost: st.unlockCost,
        });
      }
    }

    // Auto-Conveyor Build Pads (only after the SMT stations are bought!)
    const aoiUnlocked = W.stations.find((s) => s.id === 'aoi')?.unlocked;
    if (aoiUnlocked && !W.autoBeltSMT) {
      zones.push({
        id: 'build_belt_smt',
        x: 685,
        y: 462,
        radius: 44,
        label: 'Băng chuyền SMT',
        hanzi: 'SMT传送带',
        icon: '⚙️',
        kind: 'build_belt_smt',
        cost: 150,
      });
    }
    const fqcUnlocked = W.stations.find((s) => s.id === 'fqc')?.unlocked;
    if (fqcUnlocked && !W.autoBeltFATP) {
      zones.push({
        id: 'build_belt_fatp',
        x: 715,
        y: 692,
        radius: 44,
        label: 'Băng chuyền Xưởng 2',
        hanzi: '组装传送带',
        icon: '⚡',
        kind: 'build_belt_fatp',
        cost: 220,
      });
    }
  }

  return zones;
}

function drawRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChibiSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  spriteKey: FactorySpriteKey,
  walkPhase: number,
  isWalking: boolean,
  now: number,
  facing: number,
  carried: CarriedStack | null,
  label: string,
  badgeBg: string,
  emote?: { text: string; timer: number } | null
) {
  const bob = isWalking ? Math.abs(Math.sin(walkPhase)) * 5.2 : 0;
  const tilt = isWalking ? Math.sin(walkPhase) * 0.06 : 0;
  const breathY = isWalking ? 1 - Math.abs(Math.sin(walkPhase)) * 0.03 : 1 + Math.sin(now * 0.004) * 0.018;

  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = 'rgba(30, 41, 59, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 17, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const img = spriteCache[spriteKey];
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(0, -bob);
    ctx.rotate(tilt);
    ctx.scale(facing < 0 ? -1 : 1, breathY);
    const drawH = 82;
    const drawW = drawH * (img.naturalWidth / img.naturalHeight);
    ctx.drawImage(img, -drawW / 2, -drawH + 8, drawW, drawH);
    ctx.restore();
  }

  // Multi-stack carried items (custom hand-drawn sprites!)
  if (carried && carried.count > 0) {
    const itemKey = CARRY_ITEM_SPRITE[carried.id];
    const itemImg = itemKey ? spriteCache[itemKey] : undefined;
    for (let i = 0; i < carried.count; i++) {
      ctx.save();
      ctx.translate(facing * 26, -26 - i * 12 - bob);
      if (itemImg && itemImg.complete && itemImg.naturalWidth > 0) {
        const ih = 24;
        const iw = ih * (itemImg.naturalWidth / itemImg.naturalHeight);
        ctx.drawImage(itemImg, -iw / 2, -ih / 2, iw, ih);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.2;
        drawRoundRect(ctx, -14, -10, 28, 20, 7);
        ctx.fill();
        ctx.stroke();
        ctx.font = '15px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(carried.icon, 0, 1);
      }
      ctx.restore();
    }
    if (carried.count > 1) {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(facing * 38, -26 - carried.count * 10 - bob, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`x${carried.count}`, facing * 38, -25.5 - carried.count * 10 - bob);
    }
  }

  if (emote && emote.timer > 0) {
    ctx.save();
    ctx.translate(0, -92 - bob);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emote.text, 0, 1);
    ctx.restore();
  }

  ctx.font = 'bold 10px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'center';
  const w = ctx.measureText(label).width + 12;
  ctx.fillStyle = badgeBg;
  drawRoundRect(ctx, -w / 2, 10, w, 16, 7);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(label, 0, 21);

  ctx.restore();
}

function getNextGuidancePoint(W: FactoryWorldRef): { x: number; y: number; color: string } | null {
  const c = W.player.carried;
  const byId = Object.fromEntries(W.stations.map((s) => [s.id, s])) as Record<StationId, StageStation>;

  // 1. Alarming station
  const alarmed = W.stations.find((s) => s.unlocked && s.alarm);
  if (alarmed && alarmed.alarm) {
    const def = ALARMS[alarmed.alarm];
    if (def.requiredSupply && c?.id !== def.requiredSupply) {
      const z = getActiveZones(W).find((zn) => zn.itemId === def.requiredSupply);
      if (z) return { x: z.x, y: z.y - 36, color: '#ef4444' };
    }
    return { x: alarmed.x, y: alarmed.y - 84, color: '#ef4444' };
  }

  // 2. Delivering carried board to matching unlocked station or Shipping
  if (c) {
    const targetSt = W.stations.find((s) => s.unlocked && s.accepts === c.id);
    if (targetSt) return { x: targetSt.x, y: targetSt.y - 76, color: '#0284c7' };
    // In Founder Mode, if the next downstream machine isn't bought yet, ship the board to earn capital!
    if (
      c.id === 'pcb_printed' ||
      c.id === 'pcb_mounted' ||
      c.id === 'pcb_reflowed' ||
      c.id === 'smt_ok' ||
      c.id === 'assy_done' ||
      c.id === 'te_pass' ||
      c.id === 'fqc_pass'
    ) {
      return { x: 1145, y: 505, color: '#10b981' };
    }
  }

  // 3. Ready output waiting on any station (prioritize furthest downstream!)
  for (const id of ['fqc', 'te', 'assy', 'aoi', 'reflow', 'mounter', 'printer'] as StationId[]) {
    if (byId[id].unlocked && byId[id].outputCount > 0) {
      return { x: byId[id].x, y: byId[id].y - 86, color: '#f59e0b' };
    }
  }

  // 4. Cash on floor
  if (W.cashBundles.length > 0) {
    return { x: W.cashBundles[0].x, y: W.cashBundles[0].y - 24, color: '#16a34a' };
  }

  // 5. Pick up PCB blank (or buy Printer first in Founder Mode!)
  if (!byId.printer.unlocked) {
    return { x: byId.printer.x, y: byId.printer.y - 42, color: '#16a34a' };
  }
  if (!byId.printer.processing && byId.printer.inputQueue === 0) {
    return { x: 130, y: 168, color: '#0284c7' };
  }
  return null;
}

interface FactoryCanvasProps {
  worldRef: React.MutableRefObject<FactoryWorldRef>;
  paused: boolean;
  onZoneTrigger: (zone: FactoryZone) => void;
  onStationInteract: (station: StageStation) => void;
  onStationFinished: (station: StageStation) => void;
  onAutoShipBoard: (kind: 'smt_ok' | 'te_pass' | 'fqc_pass') => void;
  onCollectCash: (amount: number) => void;
}

export const FactoryCanvas: React.FC<FactoryCanvasProps> = ({
  worldRef,
  paused,
  onZoneTrigger,
  onStationInteract,
  onStationFinished,
  onAutoShipBoard,
  onCollectCash,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const joystickRef = useRef({ active: false, ox: 0, oy: 0, cx: 0, cy: 0 });
  const transformRef = useRef({ scale: 1, offsetX: 0, offsetY: 0 });
  const dustTimerRef = useRef(0);

  useEffect(() => {
    preloadAllFactorySprites();
  }, []);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      keysRef.current[e.code] = true;
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const W = worldRef.current;
      const viewW = canvas.getBoundingClientRect().width;
      const viewH = canvas.getBoundingClientRect().height;

      // Responsive Auto-Fit Scaling for the full 4-zone factory
      const fitScale = Math.min(1.0, Math.min((viewW - 14) / FAC_W, (viewH - 88) / FAC_H));
      const scale = Math.max(0.55, fitScale);
      const offsetX = (viewW - FAC_W * scale) / 2;
      const offsetY = Math.max(46, (viewH - FAC_H * scale) / 2);
      transformRef.current = { scale, offsetX, offsetY };

      let isPlayerWalking = false;

      // ========== 1. SIMULATION UPDATE ==========
      if (!paused) {
        const p = W.player;
        if (p.interactCooldown > 0) p.interactCooldown = Math.max(0, p.interactCooldown - dt);
        if (W.screenShake > 0) W.screenShake = Math.max(0, W.screenShake - dt * 18);
        if (p.emote && p.emote.timer > 0) {
          p.emote.timer -= dt;
          if (p.emote.timer <= 0) p.emote = null;
        }
        if (W.bossQuote.timer > 0) W.bossQuote.timer -= dt;

        const speed = 285;
        let vx = 0;
        let vy = 0;
        if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) vy -= 1;
        if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) vy += 1;
        if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) vx -= 1;
        if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) vx += 1;

        if (joystickRef.current.active) {
          const dx = joystickRef.current.cx - joystickRef.current.ox;
          const dy = joystickRef.current.cy - joystickRef.current.oy;
          const d = Math.hypot(dx, dy);
          if (d > 10) {
            vx = dx / d;
            vy = dy / d;
            p.targetX = null;
            p.targetY = null;
            p.waypoints = [];
          }
        } else if (vx !== 0 || vy !== 0) {
          const l = Math.hypot(vx, vy);
          vx /= l;
          vy /= l;
          p.targetX = null;
          p.targetY = null;
          p.waypoints = [];
        } else if (p.waypoints && p.waypoints.length > 0) {
          const wp = p.waypoints[0];
          const dx = wp.x - p.x;
          const dy = wp.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d > 8) {
            vx = dx / d;
            vy = dy / d;
          } else {
            p.waypoints.shift();
            if (p.waypoints.length === 0) {
              p.targetX = null;
              p.targetY = null;
            }
          }
        } else if (p.targetX !== null && p.targetY !== null) {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          const d = Math.hypot(dx, dy);
          if (d > 7) {
            vx = dx / d;
            vy = dy / d;
          } else {
            p.targetX = null;
            p.targetY = null;
          }
        }

        if (vx !== 0 || vy !== 0) {
          isPlayerWalking = true;
          const nx = Math.max(72, Math.min(FAC_W - 72, p.x + vx * speed * dt));
          const ny = Math.max(150, Math.min(FAC_H - 44, p.y + vy * speed * dt));
          // Axis-separated wall collision so player slides cleanly along walls & walks THROUGH doors!
          if (!isBlockedByWall(nx, p.y)) p.x = nx;
          if (!isBlockedByWall(p.x, ny)) p.y = ny;
          if (Math.abs(vx) > 0.1) p.facing = vx > 0 ? 1 : -1;
          p.walkPhase += dt * 14;

          dustTimerRef.current += dt;
          if (dustTimerRef.current >= 0.16) {
            dustTimerRef.current = 0;
            W.particles.push({
              x: p.x + (Math.random() * 8 - 4),
              y: p.y + 4,
              vx: -vx * 22,
              vy: -12,
              size: 3 + Math.random() * 2,
              color: 'rgba(148, 163, 184, 0.5)',
              life: 0,
              maxLife: 0.35,
              shape: 'circle',
            });
          }
        }

        W.beltOffset = (W.beltOffset + 44 * dt) % 24;

        // Tick All 7 Production Stations
        const byId = Object.fromEntries(W.stations.map((s) => [s.id, s])) as Record<StationId, StageStation>;
        for (const st of W.stations) {
          if (!st.unlocked || st.alarm) continue;
          if (!st.processing && st.inputQueue > 0) {
            st.inputQueue -= 1;
            st.processing = true;
            st.processProgress = 0;
          }
          if (st.processing) {
            st.processProgress += (dt * W.speedMult) / st.processDuration;
            if (st.processProgress >= 1) {
              st.processing = false;
              st.processProgress = 0;
              st.outputCount += 1;
              spawnParticles(W, st.x, st.y - 24, 9, ['#38bdf8', '#fbbf24', '#34d399'], 80, 'circle');
              onStationFinished(st);
            }
          }
        }

        // Auto-Conveyor SMT (Printer -> Mounter -> Reflow -> AOI)
        if (W.autoBeltSMT) {
          const pairs: [StationId, StationId][] = [
            ['printer', 'mounter'],
            ['mounter', 'reflow'],
            ['reflow', 'aoi'],
          ];
          for (const [fromId, toId] of pairs) {
            const from = byId[fromId];
            const to = byId[toId];
            if (from.outputCount > 0 && !to.alarm && to.inputQueue < 4) {
              from.outputCount -= 1;
              to.inputQueue += 1;
            }
          }
        }

        // Auto-Conveyor FATP (AOI -> ASSY -> TE -> FQC -> Shipping)
        if (W.autoBeltFATP && byId.fqc.unlocked) {
          const pairs: [StationId, StationId][] = [
            ['aoi', 'assy'],
            ['assy', 'te'],
            ['te', 'fqc'],
          ];
          for (const [fromId, toId] of pairs) {
            const from = byId[fromId];
            const to = byId[toId];
            if (from.unlocked && to.unlocked && from.outputCount > 0 && !to.alarm && to.inputQueue < 4) {
              from.outputCount -= 1;
              to.inputQueue += 1;
            }
          }
          if (byId.fqc.outputCount > 0) {
            byId.fqc.outputCount -= 1;
            onAutoShipBoard('fqc_pass');
          }
        }

        // Interactive Floor Zones (strictly no modal re-open loop!)
        const zones = getActiveZones(W);
        let activeZone: FactoryZone | null = null;
        for (const z of zones) {
          if (Math.hypot(p.x - z.x, p.y - z.y) <= z.radius) {
            activeZone = z;
            break;
          }
        }
        if (activeZone) {
          const isModalPad = activeZone.kind === 'office' || activeZone.kind === 'upgrades';
          if (p.standZoneId !== activeZone.id) {
            p.standZoneId = activeZone.id;
            p.standProgress = 0;
            p.zoneTriggered = false;
          } else if (!p.zoneTriggered) {
            const chargeRate = activeZone.kind.startsWith('build_') ? 1.3 : activeZone.kind === 'pickup' ? 3.5 : 2.8;
            p.standProgress = Math.min(1, p.standProgress + dt * chargeRate);
            if (p.standProgress >= 1) {
              p.standProgress = 0;
              const canKeepStacking =
                activeZone.kind === 'pickup' &&
                activeZone.itemId === 'pcb_blank' &&
                (!p.carried || (p.carried.id === 'pcb_blank' && p.carried.count < p.carried.maxStack - 1));
              p.zoneTriggered = isModalPad || !canKeepStacking;
              onZoneTrigger(activeZone);
            }
          }
        } else {
          p.standZoneId = null;
          p.standProgress = 0;
          p.zoneTriggered = false;
        }

        // Station Proximity Interaction
        if (p.interactCooldown <= 0) {
          for (const st of W.stations) {
            if (st.unlocked && Math.hypot(p.x - st.x, p.y - (st.y + 52)) <= 68) {
              onStationInteract(st);
              break;
            }
          }
        }

        // 4 Distinct AI Workers Automation Loop (walking strictly through doorways!)
        const sendWorkerTo = (w: AIWorker, tx: number, ty: number) => {
          w.targetX = tx;
          w.targetY = ty;
          w.waypoints = buildFactoryPath(w.x, w.y, tx, ty);
        };

        for (const w of W.workers) {
          if (w.waypoints && w.waypoints.length > 0) {
            const wp = w.waypoints[0];
            const dx = wp.x - w.x;
            const dy = wp.y - w.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 7) {
              w.x += (dx / dist) * 185 * dt;
              w.y += (dy / dist) * 185 * dt;
              if (Math.abs(dx) > 1) w.facing = dx > 0 ? 1 : -1;
              w.walkPhase += dt * 12;
              continue;
            } else {
              w.x = wp.x;
              w.y = wp.y;
              w.waypoints.shift();
              if (w.waypoints.length > 0) continue;
            }
          }

          if (w.role === 'material') {
            if (w.taskPhase === 'idle' && !byId.printer.alarm && byId.printer.unlocked && byId.printer.inputQueue < 2) {
              w.taskPhase = 'pickup';
              sendWorkerTo(w, 130, 224);
            } else if (w.taskPhase === 'pickup') {
              w.carried = { id: 'pcb_blank', icon: '🟩', hanzi: 'PCB空板', nameVi: 'Mạch trắng', count: 1, maxStack: 1 };
              w.taskPhase = 'deliver';
              sendWorkerTo(w, byId.printer.x, byId.printer.y + 66);
            } else if (w.taskPhase === 'deliver') {
              byId.printer.inputQueue += 1;
              w.carried = null;
              w.taskPhase = 'idle';
            }
          } else if (w.role === 'smt') {
            if (w.taskPhase === 'idle') {
              const smtAlarm = (['printer', 'mounter', 'reflow'] as StationId[]).find((id) => byId[id].alarm);
              if (smtAlarm) {
                w.fromStation = smtAlarm;
                w.taskPhase = 'repair_pickup';
                sendWorkerTo(w, 392, 224);
              } else {
                const hops: [StationId, StationId][] = [
                  ['reflow', 'aoi'],
                  ['mounter', 'reflow'],
                  ['printer', 'mounter'],
                ];
                for (const [f, t] of hops) {
                  if (byId[f].unlocked && byId[t].unlocked && byId[f].outputCount > 0 && !byId[t].alarm && byId[t].inputQueue < 3) {
                    w.fromStation = f;
                    w.toStation = t;
                    w.taskPhase = 'pickup';
                    sendWorkerTo(w, byId[f].x, byId[f].y + 66);
                    break;
                  }
                }
              }
            } else if (w.taskPhase === 'repair_pickup') {
              w.carried = { id: 'smt_tool', icon: '🔧', hanzi: '维修', nameVi: 'Sửa SMT', count: 1, maxStack: 1 };
              w.taskPhase = 'repair_fix';
              const target = byId[w.fromStation || 'mounter'];
              sendWorkerTo(w, target.x, target.y + 66);
            } else if (w.taskPhase === 'repair_fix') {
              const target = byId[w.fromStation || 'mounter'];
              target.alarm = null;
              spawnParticles(W, target.x, target.y - 20, 14, ['#22c55e', '#fbbf24'], 95, 'rect');
              w.carried = null;
              w.taskPhase = 'idle';
            } else if (w.taskPhase === 'pickup' && w.fromStation && w.toStation && w.toStation !== 'ship') {
              const f = byId[w.fromStation];
              if (f.outputCount > 0) {
                f.outputCount -= 1;
                w.carried = { ...f.produces, count: 1, maxStack: 1 };
                w.taskPhase = 'deliver';
                sendWorkerTo(w, byId[w.toStation].x, byId[w.toStation].y + 66);
              } else {
                w.taskPhase = 'idle';
              }
            } else if (w.taskPhase === 'deliver' && w.toStation && w.toStation !== 'ship') {
              byId[w.toStation].inputQueue += 1;
              w.carried = null;
              w.taskPhase = 'idle';
            }
          } else if (w.role === 'qc') {
            if (w.taskPhase === 'idle' && byId.aoi.unlocked && byId.aoi.outputCount > 0) {
              w.taskPhase = 'pickup';
              sendWorkerTo(w, byId.aoi.x, byId.aoi.y + 66);
            } else if (w.taskPhase === 'pickup') {
              if (byId.aoi.outputCount > 0) {
                byId.aoi.outputCount -= 1;
                w.carried = { ...byId.aoi.produces, count: 1, maxStack: 1 };
                w.taskPhase = 'deliver';
                if (byId.assy.unlocked && byId.assy.inputQueue < 3) {
                  w.toStation = 'assy';
                  sendWorkerTo(w, byId.assy.x, byId.assy.y + 66);
                } else {
                  w.toStation = 'ship';
                  sendWorkerTo(w, 1125, 605);
                }
              } else {
                w.taskPhase = 'idle';
              }
            } else if (w.taskPhase === 'deliver') {
              if (w.toStation === 'assy') byId.assy.inputQueue += 1;
              else onAutoShipBoard('smt_ok');
              w.carried = null;
              w.taskPhase = 'idle';
            }
          } else if (w.role === 'te') {
            if (w.taskPhase === 'idle') {
              if (byId.fqc.unlocked && byId.fqc.outputCount > 0) {
                w.fromStation = 'fqc';
                w.toStation = 'ship';
                w.taskPhase = 'pickup';
                sendWorkerTo(w, byId.fqc.x, byId.fqc.y + 66);
              } else if (byId.te.unlocked && byId.te.outputCount > 0) {
                w.fromStation = 'te';
                w.toStation = byId.fqc.unlocked ? 'fqc' : 'ship';
                w.taskPhase = 'pickup';
                sendWorkerTo(w, byId.te.x, byId.te.y + 66);
              } else if (byId.assy.unlocked && byId.assy.outputCount > 0 && byId.te.unlocked) {
                w.fromStation = 'assy';
                w.toStation = 'te';
                w.taskPhase = 'pickup';
                sendWorkerTo(w, byId.assy.x, byId.assy.y + 66);
              }
            } else if (w.taskPhase === 'pickup' && w.fromStation) {
              const f = byId[w.fromStation];
              if (f.outputCount > 0) {
                f.outputCount -= 1;
                w.carried = { ...f.produces, count: 1, maxStack: 1 };
                w.taskPhase = 'deliver';
                if (w.toStation === 'ship') sendWorkerTo(w, 1125, 605);
                else if (w.toStation) sendWorkerTo(w, byId[w.toStation].x, byId[w.toStation].y + 66);
              } else {
                w.taskPhase = 'idle';
              }
            } else if (w.taskPhase === 'deliver') {
              if (w.toStation === 'ship') {
                onAutoShipBoard(w.carried?.id === 'fqc_pass' ? 'fqc_pass' : 'te_pass');
              } else if (w.toStation) {
                byId[w.toStation].inputQueue += 1;
              }
              w.carried = null;
              w.taskPhase = 'idle';
            }
          }
        }

        // Cash Magnet Collection
        for (let i = W.cashBundles.length - 1; i >= 0; i--) {
          const cb = W.cashBundles[i];
          cb.age += dt;
          const d = Math.hypot(p.x - cb.x, p.y - cb.y);
          if (d < 84) {
            cb.x += (p.x - cb.x) * Math.min(1, dt * 15);
            cb.y += (p.y - cb.y) * Math.min(1, dt * 15);
            if (d < 26) {
              onCollectCash(cb.amount);
              spawnParticles(W, cb.x, cb.y, 8, ['#22c55e', '#facc15'], 90, 'circle');
              W.floatTexts.push({
                id: `ft_${Date.now()}_${Math.random()}`,
                x: cb.x,
                y: cb.y - 20,
                text: `+${cb.amount}¥`,
                color: '#15803d',
                age: 0,
              });
              W.cashBundles.splice(i, 1);
            }
          }
        }

        for (let i = W.particles.length - 1; i >= 0; i--) {
          const pt = W.particles[i];
          pt.life += dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 120 * dt;
          if (pt.life >= pt.maxLife) W.particles.splice(i, 1);
        }

        for (let i = W.floatTexts.length - 1; i >= 0; i--) {
          W.floatTexts[i].age += dt;
          W.floatTexts[i].y -= dt * 38;
          if (W.floatTexts[i].age > 1.3) W.floatTexts.splice(i, 1);
        }
      }

      // ========== 2. RENDER FULL 4-ZONE CLEANROOM FACTORY (100% CUSTOM SPRITES) ==========
      ctx.clearRect(0, 0, viewW, viewH);
      const outerGrad = ctx.createLinearGradient(0, 0, 0, viewH);
      outerGrad.addColorStop(0, '#c7d8e2');
      outerGrad.addColorStop(1, '#dce7ec');
      ctx.fillStyle = outerGrad;
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.save();
      const shakeX = W.screenShake > 0 ? (Math.random() - 0.5) * W.screenShake : 0;
      const shakeY = W.screenShake > 0 ? (Math.random() - 0.5) * W.screenShake : 0;
      ctx.translate(offsetX + shakeX, offsetY + shakeY);
      ctx.scale(scale, scale);

      // Room Shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
      drawRoundRect(ctx, TILE - 18, 8, FAC_W - TILE * 2 + 36, FAC_H - 6, 18);
      ctx.fill();

      // ========== DISTINCT FLOORING FOR EACH OF THE 6 ZONES ==========
      // Room 1 (Top-Left: x 48..744, y 96..258): Warehouse Concrete Tiles
      for (let ty = 2; ty * TILE < 258; ty++) {
        for (let tx = 1; tx * TILE < 744; tx++) {
          ctx.fillStyle = (tx + ty) % 2 === 0 ? '#ebeae6' : '#e2e0da';
          const tw = Math.min(TILE, 744 - tx * TILE);
          const th = Math.min(TILE, 258 - ty * TILE);
          ctx.fillRect(tx * TILE, ty * TILE, tw, th);
        }
      }

      // Room 2 (Top-Mid: x 744..1272, y 96..258): Warm Oak-Wood Office Floor!
      ctx.fillStyle = '#f3e5cf';
      ctx.fillRect(744, 96, 1272 - 744, 162);
      ctx.strokeStyle = 'rgba(180, 130, 80, 0.22)';
      ctx.lineWidth = 1.2;
      for (let py = 112; py < 258; py += 18) {
        ctx.beginPath();
        ctx.moveTo(744, py);
        ctx.lineTo(1272, py);
        ctx.stroke();
      }

      // Room 3 (Middle-Main: x 48..1272, y 258..486): SMT Cleanroom (themed by Factory Tier 1/2/3!)
      const smtLight = W.factoryTier === 3 ? '#fefce8' : W.factoryTier === 2 ? '#ecfeff' : '#f4faf7';
      const smtDark = W.factoryTier === 3 ? '#fef3c7' : W.factoryTier === 2 ? '#cffafe' : '#e7f3ee';
      for (let ty = 5; ty * TILE < 486; ty++) {
        const y0 = Math.max(258, ty * TILE);
        const th = Math.min(TILE - (y0 - ty * TILE), 486 - y0);
        if (th <= 0) continue;
        for (let tx = 1; tx * TILE < 1272; tx++) {
          ctx.fillStyle = (tx + ty) % 2 === 0 ? smtLight : smtDark;
          const tw = Math.min(TILE, 1272 - tx * TILE);
          ctx.fillRect(tx * TILE, y0, tw, th);
        }
      }

      // Room 4 (Bottom-Main: x 48..1272, y 486..806): ASSY, TE Test & Packing (themed by Factory Tier 1/2/3!)
      const fatpLight = W.factoryTier === 3 ? '#eef2ff' : W.factoryTier === 2 ? '#f0fdfa' : '#f1f5fb';
      const fatpDark = W.factoryTier === 3 ? '#e0e7ff' : W.factoryTier === 2 ? '#ccfbf1' : '#e4ecf7';
      for (let ty = 10; ty * TILE < FAC_H - 14; ty++) {
        const y0 = Math.max(486, ty * TILE);
        const th = Math.min(TILE - (y0 - ty * TILE), FAC_H - 14 - y0);
        if (th <= 0) continue;
        for (let tx = 1; tx * TILE < 1272; tx++) {
          ctx.fillStyle = (tx + ty) % 2 === 0 ? fatpLight : fatpDark;
          const tw = Math.min(TILE, 1272 - tx * TILE);
          ctx.fillRect(tx * TILE, y0, tw, th);
        }
      }

      // Room 5 (Top-Right Wing: x 1272..1552, y 96..486): Canteen & Dormitory Warm Cream Tiles
      for (let ty = 2; ty * TILE < 486; ty++) {
        const y0 = Math.max(96, ty * TILE);
        const th = Math.min(TILE - (y0 - ty * TILE), 486 - y0);
        if (th <= 0) continue;
        for (let tx = 26; tx * TILE < FAC_W - TILE; tx++) {
          const x0 = Math.max(1272, tx * TILE);
          const tw = Math.min(TILE - (x0 - tx * TILE), FAC_W - TILE - x0);
          if (tw <= 0) continue;
          ctx.fillStyle = (tx + ty) % 2 === 0 ? '#fdf6ec' : '#f5ead8';
          ctx.fillRect(x0, y0, tw, th);
        }
      }

      // Room 6 (Bottom-Right Wing: x 1272..1552, y 486..806): Factory Gate & Container Yard Asphalt
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(1272, 486, FAC_W - TILE - 1272, FAC_H - 14 - 486);
      // Yellow loading bay road markings
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.72)';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(1292, 540, 240, 240);
      ctx.setLineDash([]);

      // Top Cleanroom Wall
      const wallGrad = ctx.createLinearGradient(0, 0, 0, TILE * 2);
      wallGrad.addColorStop(0, '#dde8ec');
      wallGrad.addColorStop(1, '#c3d5dd');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(TILE, 0, FAC_W - TILE * 2, TILE * 2);
      ctx.fillStyle = '#8fa6b0';
      ctx.fillRect(TILE, TILE * 2 - 10, FAC_W - TILE * 2, 10);
      ctx.fillStyle = '#7c939e';
      ctx.fillRect(TILE - 12, 0, 12, FAC_H);
      ctx.fillRect(FAC_W - TILE, 0, 12, FAC_H);
      ctx.fillRect(TILE - 12, FAC_H - 14, FAC_W - TILE * 2 + 24, 14);

      // ========== ARCHITECTURAL ROOM PARTITION WALLS & GLASS DOORWAYS ==========
      const drawHWall = (x1: number, x2: number, y: number, glass = true) => {
        // Wall shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
        ctx.fillRect(x1, y + 10, x2 - x1, 6);
        // Aluminum frame base
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x1, y, x2 - x1, 12);
        // Cleanroom glass strip on top
        if (glass) {
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(x1 + 4, y + 2, x2 - x1 - 8, 5);
        }
      };

      const drawDoorThreshold = (x: number, y: number, w: number, label: string) => {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x, y, w, 12);
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 1, w - 4, 10);
        // Door posts
        ctx.fillStyle = '#334155';
        ctx.fillRect(x - 5, y - 2, 6, 16);
        ctx.fillRect(x + w - 1, y - 2, 6, 16);
        if (label) {
          ctx.fillStyle = '#475569';
          ctx.font = 'bold 9px "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, x + w / 2, y + 23);
        }
      };

      // Vertical Wall separating Room 1 (Warehouse/IQC) & Room 2 (Director Office)
      ctx.fillStyle = '#64748b';
      ctx.fillRect(738, 96, 12, 162);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(741, 106, 6, 140);

      // Vertical Wall separating Main Factory (x=1266) & Right Wing (Canteen/Yard) with 2 side doorways!
      const drawVWall = (x: number, y1: number, y2: number) => {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x, y1, 12, y2 - y1);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(x + 3, y1 + 4, 6, Math.max(0, y2 - y1 - 8));
      };
      drawVWall(1266, 96, 320);
      // Side Door A (Canteen entrance y=320..420)
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(1266, 320, 12, 100);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2;
      ctx.strokeRect(1267, 322, 10, 96);
      drawVWall(1266, 420, 562);
      // Side Door B (Shipping Yard entrance y=562..662)
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(1266, 562, 12, 100);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2;
      ctx.strokeRect(1267, 564, 10, 96);
      drawVWall(1266, 662, FAC_H - 14);

      // Horizontal Wall between Top Rooms (Warehouse/Office) & Room 3 (SMT) — with 2 wide doorways!
      drawHWall(48, 220, 252, true);
      drawDoorThreshold(220, 252, 110, '🚪 物料通道');
      drawHWall(330, 815, 252, true);
      drawDoorThreshold(815, 252, 110, '🚪 办公室门');
      drawHWall(925, 1272, 252, true);

      // Horizontal Glass Cleanroom Wall between Room 3 (SMT) & Room 4 (ASSY/TE/Packing) + Right Wing!
      drawHWall(48, 250, 480, true);
      drawDoorThreshold(250, 480, 120, '🚪 风淋通道');
      drawHWall(370, 995, 480, true);
      drawDoorThreshold(995, 480, 120, '🚪 出货通道');
      drawHWall(1115, FAC_W - TILE, 480, true);

      // Room Plaques mounted neatly on each of the 6 rooms!
      const drawRoomPlaque = (x: number, y: number, text: string, bg: string) => {
        ctx.font = 'bold 10.5px "Be Vietnam Pro", sans-serif';
        const w = ctx.measureText(text).width + 18;
        ctx.fillStyle = bg;
        drawRoundRect(ctx, x, y, w, 20, 7);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(text, x + 9, y + 13.5);
      };
      drawRoomPlaque(174, 104, '📦 PHÒNG 1: KHO SMD & IQC (物料仓)', '#475569');
      drawRoomPlaque(766, 104, '🏢 PHÒNG 2: CHỦ QUẢN & HỢP ĐỒNG OEM (办公室)', '#b45309');
      drawRoomPlaque(62, 270, '⚡ PHÒNG 3: XƯỞNG SẠCH SMT (SMT无尘车间)', '#0369a1');
      drawRoomPlaque(62, 498, '🔬 PHÒNG 4: LẮP RÁP ASSY • TEST TE • FQC & XUẤT HÀNG', '#6d28d9');
      drawRoomPlaque(1288, 104, '🍱 PHÒNG 5: CĂNG-TIN & KTX (食堂宿舍)', '#ea580c');
      drawRoomPlaque(1288, 498, '🚚 KHU 6: CỔNG XƯỞNG & CONTAINER', '#0f766e');

      // LED Kanban Board (themed by Factory Tier & Rush Order!)
      const factoryTag =
        W.factoryTier === 3
          ? '👑 EV超级工厂'
          : W.factoryTier === 2
          ? '📡 5G智造基地'
          : '🏭 电子厂看板';
      ctx.fillStyle = W.rushOrderActive ? '#451a03' : '#0f172a';
      drawRoundRect(ctx, FAC_W / 2 - 280, 14, 560, 50, 12);
      ctx.fill();
      ctx.strokeStyle = W.rushOrderActive ? '#fbbf24' : W.factoryTier === 3 ? '#f59e0b' : W.factoryTier === 2 ? '#14b8a6' : '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = W.rushOrderActive ? '#fef08a' : '#e0f2fe';
      ctx.font = '900 14px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `${W.rushOrderActive ? '⚡ 加急插单x3! • ' : ''}${factoryTag} • ${W.kanban.rankZh} | 出货: ${W.kanban.producedOk}/${W.kanban.targetQty} | 良率: ${W.kanban.yieldPct}%`,
        FAC_W / 2,
        44
      );

      // Render Custom Conveyor Segments (conveyor_seg.png) when unlocked!
      const convImg = spriteCache.conveyor_seg;
      if (W.autoBeltSMT && convImg?.complete) {
        ctx.drawImage(convImg, 405, 332, 82, 58);
        ctx.drawImage(convImg, 646, 332, 82, 58);
        ctx.drawImage(convImg, 916, 332, 82, 58);
      } else {
        ctx.fillStyle = 'rgba(100, 116, 139, 0.45)';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('❯', 444, 368);
        ctx.fillText('❯', 674, 368);
        ctx.fillText('❯', 944, 368);
      }

      if (W.autoBeltFATP && convImg?.complete) {
        ctx.drawImage(convImg, 418, 562, 86, 60);
        ctx.drawImage(convImg, 678, 562, 86, 60);
        ctx.drawImage(convImg, 962, 562, 86, 60);
      }

      // Interactive Floor Zones
      const zones = getActiveZones(W);
      for (const z of zones) {
        const isStanding = W.player.standZoneId === z.id;
        const isBuild = z.kind.startsWith('build_');
        const canAfford = !isBuild || W.money >= (z.cost || 0);

        ctx.save();
        ctx.translate(z.x, z.y);

        ctx.fillStyle = isBuild
          ? canAfford
            ? 'rgba(34, 197, 94, 0.24)'
            : 'rgba(148, 163, 184, 0.2)'
          : z.kind === 'ship'
          ? 'rgba(16, 185, 129, 0.16)'
          : z.kind === 'office'
          ? 'rgba(245, 158, 11, 0.22)'
          : z.kind === 'upgrades'
          ? 'rgba(124, 58, 237, 0.18)'
          : z.kind === 'trash'
          ? 'rgba(239, 68, 68, 0.16)'
          : 'rgba(14, 165, 233, 0.16)';

        ctx.strokeStyle = isBuild
          ? canAfford
            ? '#16a34a'
            : '#94a3b8'
          : z.kind === 'ship'
          ? '#059669'
          : z.kind === 'office'
          ? '#d97706'
          : z.kind === 'upgrades'
          ? '#7c3aed'
          : z.kind === 'trash'
          ? '#dc2626'
          : '#0284c7';

        ctx.lineWidth = isStanding ? 3.5 : 2;
        ctx.setLineDash(isBuild ? [6, 4] : []);
        drawRoundRect(ctx, -z.radius + 3, -25, (z.radius - 3) * 2, 50, 12);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        if (isStanding && W.player.standProgress > 0) {
          ctx.fillStyle = isBuild ? 'rgba(34, 197, 94, 0.45)' : 'rgba(14, 165, 233, 0.42)';
          drawRoundRect(ctx, -z.radius + 3, -25, (z.radius - 3) * 2 * W.player.standProgress, 50, 12);
          ctx.fill();
        }

        if (z.kind !== 'ship') {
          const zSpriteKey = z.itemId ? CARRY_ITEM_SPRITE[z.itemId] : undefined;
          const zImg = zSpriteKey ? spriteCache[zSpriteKey] : undefined;
          ctx.textAlign = 'center';
          if (zImg && zImg.complete && zImg.naturalWidth > 0) {
            const ih = 22;
            const iw = ih * (zImg.naturalWidth / zImg.naturalHeight);
            ctx.drawImage(zImg, -iw / 2, -22, iw, ih);
          } else {
            ctx.font = '16px sans-serif';
            ctx.fillText(z.icon, 0, -4);
          }
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 10px "Noto Sans SC", sans-serif';
          ctx.fillText(z.hanzi, 0, 10);
          ctx.fillStyle = isBuild ? (canAfford ? '#15803d' : '#64748b') : '#475569';
          ctx.font = 'bold 9px "Be Vietnam Pro", sans-serif';
          ctx.fillText(isBuild ? `${z.label} (${z.cost}¥)` : z.label, 0, 21);
        }
        ctx.restore();
      }

      // Cash Bundles (custom hand-drawn ext_cash_stack.png!)
      for (const cb of W.cashBundles) {
        const bounce = Math.sin(cb.age * 5.5) * 3.5;
        ctx.save();
        ctx.translate(cb.x, cb.y + bounce);
        const cashImg = spriteCache.ext_cash_stack;
        if (cashImg && cashImg.complete && cashImg.naturalWidth > 0) {
          ctx.drawImage(cashImg, -20, -16, 40, 29);
        } else {
          ctx.fillStyle = '#22c55e';
          ctx.strokeStyle = '#14532d';
          ctx.lineWidth = 2;
          drawRoundRect(ctx, -18, -10, 36, 20, 5);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = '#14532d';
        drawRoundRect(ctx, -18, 8, 36, 14, 5);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`¥${cb.amount}`, 0, 18.5);
        ctx.restore();
      }

      // Click-to-walk ring
      if (W.player.targetX !== null && W.player.targetY !== null) {
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.75)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(W.player.targetX, W.player.targetY, 10 + Math.sin(now * 0.012) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // ========== DEPTH-SORTED CUSTOM SPRITES (120-ASSET STUDIO PACK) ==========
      const renderables: Array<{ y: number; draw: () => void }> = [];
      const drawProp = (key: FactorySpriteKey, x: number, y: number, w: number, h: number) => {
        const im = spriteCache[key];
        if (im && im.complete && im.naturalWidth > 0) {
          ctx.drawImage(im, x, y, w, h);
        }
      };

      // ROOM 1 (Warehouse & IQC): Shelves, Pallet, ESD Trolley, Lockers, IQC Desk, Warehouse Keeper & IQC Inspector
      renderables.push({
        y: 168,
        draw: () => {
          drawProp('p_shelf_smd', 58, 102, 58, 78);
          drawProp('prop_pallet_raw', 132, 122, 58, 58);
          drawProp('prop_locker_esd', 494, 104, 52, 82);
          drawProp('prop_trolley_esd', 546, 120, 52, 66);
          drawProp('p_iqc_desk', 606, 124, 96, 96);
          drawProp('prop_fire_ext', 696, 134, 40, 36);
          drawChibiSprite(ctx, 106, 162, 'char_warehouse', 0, false, now, 1, null, '仓管 (Thủ Kho)', 'rgba(71, 85, 105, 0.9)');
          drawChibiSprite(ctx, 648, 214, 'char_iqc', 0, false, now, -1, null, 'IQC来料检', 'rgba(13, 148, 136, 0.9)');
        },
      });

      // ROOM 2 (Director Office): Meeting Table, MES Server, Coffee Bar, Notice Board, Office Desk, Seated Director Wang & VIP Client
      renderables.push({
        y: 196,
        draw: () => {
          drawProp('prop_server_mes', 754, 126, 42, 68);
          drawProp('life_coffee_bar', 804, 128, 54, 60);
          drawProp('life_notice_board', 874, 126, 68, 40);
          drawProp('prop_meeting_table', 958, 128, 86, 66);
          drawProp('p_office_desk', 1068, 128, 122, 110);
          drawProp('ext_trophy_gold', 1110, 118, 30, 34);
          drawProp('life_plant_large', 1212, 118, 48, 62);
          if (W.unlockedUpgrades.includes('staff_pmc')) {
            drawChibiSprite(ctx, 996, 178, 'char_pmc', 0, false, now, -1, null, 'PMC生管', 'rgba(124, 58, 237, 0.92)');
          }
          drawChibiSprite(ctx, 1064, 196, 'director_sit', 0, false, now, 1, null, '王厂长 (Sếp)', 'rgba(30, 58, 138, 0.92)');
          drawChibiSprite(ctx, 1188, 208, 'client_vip', 0, false, now, -1, null, '客户 (Khách OEM)', 'rgba(180, 83, 9, 0.92)');
        },
      });

      // ROOM 3 (SMT Cleanroom): Air Shower, ESD Gate, Kanban TV, Whiteboard, AC Unit, Unloader, Line Leader, Patrolling AGV Robot + Purchased High-Tech SMT Machines!
      renderables.push({
        y: 310,
        draw: () => {
          drawProp('prop_esd_gate', 56, 294, 58, 68);
          drawProp('prop_ac_unit', 56, 396, 36, 78);
          drawProp('prop_kanban_tv', 432, 266, 74, 62);
          drawProp('prop_whiteboard', 704, 266, 50, 62);
          drawProp('ext_sign_esd', 1184, 286, 40, 52);
          drawProp('mach_unloader', 1152, 318, 72, 104);
          if (W.unlockedUpgrades.includes('up_spi_3d')) {
            drawProp('mach_spi', 418, 386, 66, 62);
          }
          if (W.unlockedUpgrades.includes('up_laser_qr')) {
            drawProp('mach_laser_mark', 216, 282, 56, 60);
          }
          if (W.unlockedUpgrades.includes('up_wave_solder')) {
            drawProp('mach_wave_solder', 886, 266, 102, 74);
            drawProp('mach_pcb_washer', 1000, 272, 62, 52);
          }
          if (W.unlockedUpgrades.includes('staff_me')) {
            drawChibiSprite(ctx, 512, 314, 'char_me', 0, false, now, 1, null, 'ME设备师', 'rgba(2, 132, 199, 0.92)');
          }
          drawChibiSprite(ctx, 748, 310, 'char_leader', 0, false, now, -1, null, '线长 (Tổ Trưởng)', 'rgba(219, 39, 119, 0.9)');
        },
      });

      // Patrolling AGV Robot in SMT Cleanroom when Auto-Belt SMT is active!
      if (W.autoBeltSMT) {
        const agvX = 280 + ((Math.sin(now * 0.0012) + 1) / 2) * 760;
        renderables.push({
          y: 448,
          draw: () => {
            drawProp('mach_agv_robot', agvX - 32, 412, 64, 54);
          },
        });
      }

      // Air Shower Booth near Door 3 (sits cleanly inside Room 3 above the partition wall)
      renderables.push({
        y: 468,
        draw: () => {
          drawProp('prop_air_shower', 184, 410, 56, 68);
        },
      });

      // ROOM 4 (ASSY / TE / FQC / Packing): Extra 5S Equipment + Purchased High-Tech Machines (X-Ray, Robot Screw, RF 5G) & IE Engineer!
      renderables.push({
        y: 720,
        draw: () => {
          drawProp('prop_solder_iron', 78, 546, 78, 72);
          drawProp('prop_tool_cabinet', 74, 650, 54, 68);
          drawProp('mach_aging_rack', 160, 648, 54, 82);
          drawProp('mach_ict_tester', 456, 656, 48, 80);
          drawProp('prop_microscope', 714, 668, 52, 66);
          drawProp('item_bin_ng', 918, 684, 42, 34);
          drawProp('life_trash_sort', 984, 676, 56, 58);
          if (W.unlockedUpgrades.includes('up_robot_screw')) {
            drawProp('mach_robot_screw', 240, 660, 66, 68);
          }
          if (W.unlockedUpgrades.includes('up_rf_5g')) {
            drawProp('mach_rf_shield', 554, 668, 64, 68);
          }
          if (W.unlockedUpgrades.includes('up_xray_bga')) {
            drawProp('mach_xray', 816, 658, 62, 74);
          }
          if (W.unlockedUpgrades.includes('staff_ie')) {
            drawChibiSprite(ctx, 386, 696, 'char_ie', 0, false, now, 1, null, 'IE工业师', 'rgba(217, 119, 6, 0.92)');
          }
          drawChibiSprite(ctx, 134, 622, 'char_pe', 0, false, now, 1, null, 'PE工程师', 'rgba(79, 70, 229, 0.9)');
        },
      });

      // ROOM 5 (Canteen & Dormitory Wing — x 1272..1552, y 96..480): Food Counter, Auntie Chef, Dining Table, Vending, Water Cooler, Bunk Bed, Sofa!
      renderables.push({
        y: 260,
        draw: () => {
          drawProp('life_canteen_counter', 1300, 148, 128, 106);
          drawProp('life_vending', 1468, 136, 58, 88);
          drawProp('life_water_dispenser', 1516, 152, 34, 78);
          drawChibiSprite(ctx, 1368, 224, 'char_chef', 0, false, now, 1, null, '食堂阿姨 (Cô Bếp)', 'rgba(234, 88, 12, 0.92)');
        },
      });
      renderables.push({
        y: 410,
        draw: () => {
          drawProp('life_canteen_table', 1296, 336, 108, 72);
          drawProp('life_bunk_bed', 1438, 304, 96, 112);
          drawProp('life_sofa_rest', 1420, 412, 92, 64);
          drawProp('life_plant_large', 1284, 416, 44, 58);
        },
      });

      // ROOM 6 (Factory Gate & Container Shipping Yard — x 1272..1552, y 486..806): Container Semi-Truck, Delivery Van, Forklift, Guardhouse, Security Guard, Gate, Flagpole, Trees!
      renderables.push({
        y: 620,
        draw: () => {
          drawProp('ext_truck_container', 1304, 536, 178, 116);
          drawProp('prop_forklift', 1478, 578, 66, 60);
          drawProp('ext_tree_outdoor', 1502, 518, 48, 50);
        },
      });
      renderables.push({
        y: 745,
        draw: () => {
          drawProp('ext_van_delivery', 1284, 672, 94, 90);
          drawProp('ext_guard_booth', 1456, 650, 88, 86);
          drawProp('ext_factory_gate', 1368, 706, 98, 92);
          drawProp('ext_flag_pole', 1514, 690, 42, 62);
          drawProp('ext_parking_moto', 1282, 744, 74, 60);
          if (W.unlockedUpgrades.includes('staff_oqc')) {
            drawChibiSprite(ctx, 1324, 628, 'char_oqc', 0, false, now, 1, null, 'OQC出货检', 'rgba(225, 29, 72, 0.92)');
          }
          drawChibiSprite(ctx, 1444, 742, 'char_security', 0, false, now, -1, null, '保安 (Bảo Vệ)', 'rgba(15, 118, 110, 0.92)');
        },
      });

      // Custom SMT Entry Loader (m_loader.png) at far left of SMT Line!
      renderables.push({
        y: 365,
        draw: () => {
          drawProp('m_loader', 118, 294, 92, 124);
          ctx.fillStyle = '#0f172a';
          drawRoundRect(ctx, 118, 412, 92, 18, 6);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10px "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('上板机 • Loader', 164, 424);
        },
      });

      // Custom Packing & Shipping Pallet (m_packing.png + mach_auto_pack.png) at bottom-right!
      renderables.push({
        y: 595,
        draw: () => {
          drawProp(W.autoBeltFATP ? 'mach_auto_pack' : 'm_packing', 1084, 514, 122, 120);
          ctx.fillStyle = '#059669';
          drawRoundRect(ctx, 1084, 632, 122, 20, 7);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10.5px "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('📦 包装出货 • Xuất Hàng', 1145, 646);
        },
      });

      // All 7 Unlocked Production Stations using 100% custom sprites!
      for (const st of W.stations) {
        if (!st.unlocked) continue;
        renderables.push({
          y: st.y + 18,
          draw: () => {
            ctx.save();
            ctx.translate(st.x, st.y);
            const isAlarm = Boolean(st.alarm);

            // Soft ground shadow
            ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
            ctx.beginPath();
            ctx.ellipse(0, st.drawH / 2 - 12, st.drawW / 2 - 4, 16, 0, 0, Math.PI * 2);
            ctx.fill();

            const activeSpriteKey: FactorySpriteKey =
              st.id === 'mounter' && W.autoBeltSMT ? 'mach_mounter_pro' : st.sprite;
            const img = spriteCache[activeSpriteKey];
            if (img && img.complete && img.naturalWidth > 0) {
              // Subtle working hum vibration while processing!
              const hum = st.processing && !isAlarm ? Math.sin(now * 0.05) * 1.2 : 0;
              ctx.drawImage(img, -st.drawW / 2 + hum, -st.drawH / 2, st.drawW, st.drawH);
            }

            // Status LED Beacon Dot or Custom Alert Siren!
            if (isAlarm && spriteCache.ext_alert_siren?.complete) {
              ctx.drawImage(spriteCache.ext_alert_siren, st.drawW / 2 - 22, -st.drawH / 2 - 14, 22, 42);
            } else {
              ctx.fillStyle = isAlarm
                ? Math.sin(now * 0.015) > 0
                  ? '#ef4444'
                  : '#7f1d1d'
                : st.processing
                ? '#22c55e'
                : '#eab308';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(st.drawW / 2 - 10, -st.drawH / 2 + 12, 7, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }

            // Input Queue Badge
            if (st.inputQueue > 0) {
              ctx.fillStyle = '#0284c7';
              drawRoundRect(ctx, -st.drawW / 2, -st.drawH / 2 - 6, 36, 18, 6);
              ctx.fill();
              ctx.fillStyle = '#ffffff';
              ctx.font = 'bold 10px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.fillText(`+${st.inputQueue}`, -st.drawW / 2 + 18, -st.drawH / 2 + 6.5);
            }

            // Processing Progress Bar
            if (st.processing) {
              ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
              drawRoundRect(ctx, -40, -st.drawH / 2 - 14, 80, 10, 5);
              ctx.fill();
              ctx.fillStyle = '#22c55e';
              drawRoundRect(ctx, -38, -st.drawH / 2 - 12, 76 * Math.min(1, st.processProgress), 6, 3);
              ctx.fill();
            }

            // Output Tray Pill
            if (st.outputCount > 0) {
              const pulse = Math.sin(now * 0.008) * 3;
              ctx.fillStyle = '#fef9c3';
              ctx.strokeStyle = '#ca8a04';
              ctx.lineWidth = 2.2;
              drawRoundRect(ctx, -46, -st.drawH / 2 - 32 + pulse, 92, 24, 10);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#854d0e';
              ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(`${st.produces.icon} Lấy (${st.outputCount})`, 0, -st.drawH / 2 - 16 + pulse);
            }

            // Station Label Pill
            const mText = `${st.hanzi} • ${st.labelVi}`;
            ctx.font = 'bold 10px "Noto Sans SC", sans-serif';
            ctx.textAlign = 'center';
            const bw = Math.max(96, ctx.measureText(mText).width + 16);
            ctx.fillStyle = isAlarm ? '#dc2626' : '#0f172a';
            drawRoundRect(ctx, -bw / 2, st.drawH / 2 - 6, bw, 18, 6);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(mText, 0, st.drawH / 2 + 6.5);

            // Alarm Speech Bubble
            if (st.alarm) {
              const def = ALARMS[st.alarm];
              const text = `${!W.hideIcons ? def.icon + ' ' : ''}${def.hanzi}`;
              ctx.font = 'bold 12px "Noto Sans SC", sans-serif';
              const tw = Math.max(132, ctx.measureText(text).width + 24);
              const bh = !W.hidePinyin ? 40 : 26;
              const by = -st.drawH / 2 - 42;

              ctx.fillStyle = '#fff1f2';
              ctx.strokeStyle = '#e11d48';
              ctx.lineWidth = 2.2;
              drawRoundRect(ctx, -tw / 2, by - bh / 2, tw, bh, 10);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#be123c';
              ctx.fillText(text, 0, by - (bh > 30 ? 3 : -4));
              if (!W.hidePinyin) {
                ctx.fillStyle = '#9f1239';
                ctx.font = '600 9.5px "Be Vietnam Pro", sans-serif';
                ctx.fillText(def.pinyin, 0, by + 11);
              }
            }

            ctx.restore();
          },
        });
      }

      // Hired AI Workers (switch to seated pose when idle at station!)
      for (const w of W.workers) {
        const wMoving = Math.hypot(w.targetX - w.x, w.targetY - w.y) > 7;
        let wSprite: FactorySpriteKey = w.spriteKey;
        if (!wMoving && w.taskPhase === 'idle') {
          if (w.role === 'qc') wSprite = 'worker_qc_sit';
          else if (w.role === 'te') wSprite = 'worker_te_sit';
        }
        renderables.push({
          y: w.y,
          draw: () =>
            drawChibiSprite(ctx, w.x, w.y, wSprite, w.walkPhase, wMoving, now, w.facing, w.carried, `${w.nameVi} (${w.nameZh})`, 'rgba(22, 163, 74, 0.9)'),
        });
      }

      // Player Character (switches to player_work.png when operating a machine!)
      const nearWorkingStation =
        !isPlayerWalking &&
        W.stations.some((st) => st.unlocked && st.processing && Math.hypot(W.player.x - st.x, W.player.y - (st.y + 66)) < 58);
      renderables.push({
        y: W.player.y,
        draw: () =>
          drawChibiSprite(
            ctx,
            W.player.x,
            W.player.y,
            nearWorkingStation ? 'player_work' : 'player',
            W.player.walkPhase,
            isPlayerWalking,
            now,
            W.player.facing,
            W.player.carried,
            `Bạn (${W.kanban.rankCode})`,
            'rgba(2, 132, 199, 0.94)',
            W.player.emote
          ),
      });

      renderables.sort((a, b) => a.y - b.y);
      renderables.forEach((r) => r.draw());

      // Bobbing Objective Pointer Arrow
      const guidePt = getNextGuidancePoint(W);
      if (guidePt) {
        const arrowBob = Math.sin(now * 0.009) * 5;
        ctx.save();
        ctx.translate(guidePt.x, guidePt.y + arrowBob);
        ctx.fillStyle = guidePt.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(-9, -6);
        ctx.lineTo(9, -6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (const pt of W.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        if (pt.shape === 'rect') {
          ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Floating +¥ Texts
      for (const ft of W.floatTexts) {
        ctx.globalAlpha = Math.max(0, 1 - ft.age / 1.3);
        ctx.fillStyle = ft.color;
        ctx.font = '900 17px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      if (joystickRef.current.active) {
        const j = joystickRef.current;
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.5)';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(j.ox, j.oy, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const dx = j.cx - j.ox;
        const dy = j.cy - j.oy;
        const dist = Math.min(30, Math.hypot(dx, dy));
        const ang = Math.atan2(dy, dx);
        ctx.fillStyle = 'rgba(2, 132, 199, 0.85)';
        ctx.beginPath();
        ctx.arc(j.ox + Math.cos(ang) * dist, j.oy + Math.sin(ang) * dist, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [worldRef, paused, onZoneTrigger, onStationInteract, onStationFinished, onAutoShipBoard, onCollectCash]);

  const downPos = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    downPos.current = { x, y };
    joystickRef.current = { active: false, ox: x, oy: y, cx: x, cy: y };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!downPos.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (Math.hypot(x - downPos.current.x, y - downPos.current.y) > 16) {
      joystickRef.current.active = true;
      joystickRef.current.cx = x;
      joystickRef.current.cy = y;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (!joystickRef.current.active && downPos.current) {
      const W = worldRef.current;
      const { scale, offsetX, offsetY } = transformRef.current;
      const destX = Math.max(72, Math.min(FAC_W - 72, (x - offsetX) / scale));
      const destY = Math.max(150, Math.min(FAC_H - 44, (y - offsetY) / scale));
      W.player.targetX = destX;
      W.player.targetY = destY;
      W.player.waypoints = buildFactoryPath(W.player.x, W.player.y, destX, destY);
    }
    downPos.current = null;
    joystickRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="w-full h-full block touch-none select-none cursor-pointer"
    />
  );
};

export type { MachineStageId, SupplyItemId };
