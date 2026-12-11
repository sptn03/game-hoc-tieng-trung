import React, { useEffect, useRef } from 'react';
import {
  CUSTOMER_ARCHETYPES,
  MENU_ITEMS,
  REPAIR_PARTS,
} from '../data/curriculum';
import {
  CustomerArchetypeId,
  MenuItemId,
  RepairPartId,
} from '../types/game';

export type CarriedItem =
  | { kind: 'food'; id: MenuItemId; icon: string; hanzi: string }
  | { kind: 'tool'; id: RepairPartId; icon: string; hanzi: string }
  | null;

export interface Waypoint {
  x: number;
  y: number;
}

export interface WorldCustomer {
  uid: string;
  archetypeId: CustomerArchetypeId;
  x: number;
  y: number;
  waypoints: Waypoint[];
  facing: number; // -1 left, 1 right
  state: 'entering' | 'at_counter' | 'walking_to_pc' | 'seated' | 'leaving';
  pcId: number | null;
  seatedTimer: number;
  maxSeatedTime: number;
  // Active request while at_counter or seated
  wantPC: boolean;
  wantHours: number;
  wantFood: MenuItemId | null;
  brokenPart: RepairPartId | null;
  speechHanzi: string;
  speechPinyin: string;
  speechVi: string;
  speechIcon: string;
  patience: number;
  maxPatience: number;
  hintUsed: boolean;
  servedCounter: boolean;
  walkPhase: number;
  wrongCooldown: number; // prevents spamming wrong-item buzzer
}

export interface WorldPC {
  id: number;
  x: number;
  y: number;
  unlocked: boolean;
  unlockCost: number;
  tier: 'crt' | 'gaming';
  occupantUid: string | null;
  brokenPart: RepairPartId | null;
}

export interface CashStack {
  id: string;
  x: number;
  y: number;
  amount: number;
  age: number;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  age: number;
}

export interface WorldStateRef {
  player: {
    x: number;
    y: number;
    targetX: number | null;
    targetY: number | null;
    facing: number;
    walkPhase: number;
    carried: CarriedItem;
    standZoneId: string | null;
    standProgress: number; // 0..1
    onCounterPad: boolean;
  };
  pcs: WorldPC[];
  customers: WorldCustomer[];
  cashStacks: CashStack[];
  floatingTexts: FloatingText[];
  camera: { x: number; y: number };
  unlockedMilkTea: boolean;
  day: number;
  money: number;
  hidePinyin: boolean;
  hideIcons: boolean;
}

export interface ZoneDef {
  id: string;
  x: number;
  y: number;
  radius: number;
  label: string;
  hanzi: string;
  icon: string;
  kind: 'counter' | 'food' | 'tool' | 'trash' | 'build_pc' | 'build_milktea';
  foodId?: MenuItemId;
  toolId?: RepairPartId;
  pcId?: number;
  cost?: number;
}

export const WORLD_W = 1056;
export const WORLD_H = 672;
export const TILE = 48;

// Counter coordinates: Desk at (200, 320), Boss stands BEHIND desk at (200, 265), Customer stands IN FRONT at (200, 415)
export const COUNTER_PAD = { x: 196, y: 278 };
export const COUNTER_QUEUE = { x: 204, y: 416 };
export const AISLE_Y = 370;

export function getPCSeatPos(pc: WorldPC): Waypoint {
  // Aligns character's bent knees right onto the red plastic stool facing the monitor!
  return { x: pc.x - 22, y: pc.y + 40 };
}

export function buildPathToPC(fromX: number, fromY: number, pc: WorldPC): Waypoint[] {
  const seat = getPCSeatPos(pc);
  // Walk neatly along aisle without cutting through desks
  const aisleY = pc.y < 360 ? 372 : 548;
  return [
    { x: fromX, y: aisleY },
    { x: seat.x, y: aisleY },
    { x: seat.x, y: seat.y },
  ];
}

export function buildPathToExit(fromX: number, fromY: number): Waypoint[] {
  const aisleY = fromY < 360 ? 372 : 548;
  return [
    { x: fromX, y: aisleY },
    { x: WORLD_W / 2, y: aisleY },
    { x: WORLD_W / 2, y: WORLD_H - 22 },
  ];
}

export const INITIAL_WORLD_PCS: WorldPC[] = [
  { id: 1, x: 520, y: 266, unlocked: true, unlockCost: 0, tier: 'crt', occupantUid: null, brokenPart: null },
  { id: 2, x: 684, y: 266, unlocked: true, unlockCost: 0, tier: 'crt', occupantUid: null, brokenPart: null },
  { id: 3, x: 848, y: 266, unlocked: true, unlockCost: 0, tier: 'crt', occupantUid: null, brokenPart: null },
  { id: 4, x: 520, y: 454, unlocked: false, unlockCost: 60, tier: 'crt', occupantUid: null, brokenPart: null },
  { id: 5, x: 684, y: 454, unlocked: false, unlockCost: 110, tier: 'crt', occupantUid: null, brokenPart: null },
  { id: 6, x: 848, y: 454, unlocked: false, unlockCost: 180, tier: 'crt', occupantUid: null, brokenPart: null },
];

export function getWorldZones(pcs: WorldPC[], unlockedMilkTea: boolean): ZoneDef[] {
  const zones: ZoneDef[] = [
    // Counter serving pad (behind the reception desk)
    {
      id: 'counter',
      x: COUNTER_PAD.x,
      y: COUNTER_PAD.y,
      radius: 44,
      label: 'Quầy',
      hanzi: '收银台',
      icon: '💻',
      kind: 'counter',
    },
    // Kitchen & Drink pads along top-left
    { id: 'food_water', x: 120, y: 140, radius: 34, label: 'Nước', hanzi: '水', icon: '💧', kind: 'food', foodId: 'water' },
    { id: 'food_cola', x: 204, y: 140, radius: 34, label: 'Coca', hanzi: '可乐', icon: '🥤', kind: 'food', foodId: 'cola' },
    { id: 'food_iced_tea', x: 288, y: 140, radius: 34, label: 'Trà chanh', hanzi: '冰红茶', icon: '🍋', kind: 'food', foodId: 'iced_tea' },
    { id: 'food_noodles', x: 372, y: 140, radius: 34, label: 'Mì tôm', hanzi: '泡面', icon: '🍜', kind: 'food', foodId: 'noodles' },
    unlockedMilkTea
      ? { id: 'food_milk_tea', x: 456, y: 140, radius: 34, label: 'Trà sữa', hanzi: '奶茶', icon: '🧋', kind: 'food', foodId: 'milk_tea' }
      : { id: 'build_milktea', x: 456, y: 140, radius: 36, label: 'Quầy Trà Sữa', hanzi: '奶茶机', icon: '🧋', kind: 'build_milktea', cost: 85 },
    // Toolbox pads along top-right
    { id: 'tool_mouse', x: 660, y: 140, radius: 34, label: 'Chuột', hanzi: '鼠标', icon: '🖱️', kind: 'tool', toolId: 'mouse' },
    { id: 'tool_headset', x: 744, y: 140, radius: 34, label: 'Tai nghe', hanzi: '耳机', icon: '🎧', kind: 'tool', toolId: 'headset' },
    { id: 'tool_network', x: 828, y: 140, radius: 34, label: 'Dây mạng', hanzi: '网线', icon: '📡', kind: 'tool', toolId: 'network' },
    // Trash / Drop carried item
    { id: 'trash', x: 924, y: 140, radius: 32, label: 'Bỏ đồ', hanzi: '放回', icon: '🗑️', kind: 'trash' },
  ];

  // Build Pads for locked PCs
  for (const pc of pcs) {
    if (!pc.unlocked) {
      zones.push({
        id: `build_pc_${pc.id}`,
        x: pc.x,
        y: pc.y + 18,
        radius: 40,
        label: `Máy #${pc.id}`,
        hanzi: `${pc.id}号机`,
        icon: '🖥️',
        kind: 'build_pc',
        pcId: pc.id,
        cost: pc.unlockCost,
      });
    }
  }

  return zones;
}

interface WorldCanvasProps {
  worldRef: React.MutableRefObject<WorldStateRef>;
  paused: boolean;
  onZoneAction: (zone: ZoneDef) => void;
  onCounterStandChange: (standing: boolean) => void;
  onCustomerInteract: (customer: WorldCustomer) => void;
  onCollectCash: (amount: number) => void;
}

const SPRITE_KEYS = [
  'boss',
  'xiaoming',
  'lijie',
  'qiangge',
  'meimei',
  'wangshu',
  'xiaoming_sit',
  'lijie_sit',
  'qiangge_sit',
  'meimei_sit',
  'wangshu_sit',
  'pc_desk',
  'counter',
] as const;

type SpriteKey = (typeof SPRITE_KEYS)[number];
const spriteCache: Partial<Record<SpriteKey, HTMLImageElement>> = {};

function preloadSprites() {
  if (typeof window === 'undefined') return;
  for (const key of SPRITE_KEYS) {
    if (!spriteCache[key]) {
      const img = new Image();
      img.src = `/sprites/${key}.png`;
      spriteCache[key] = img;
    }
  }
}

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChibiCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  id: CustomerArchetypeId | 'boss',
  walkPhase: number,
  facing: number,
  isSeated: boolean,
  carried?: CarriedItem,
  label?: string
) {
  const bob = isSeated ? Math.sin(walkPhase * 1.5) * 1.0 : Math.abs(Math.sin(walkPhase)) * 5.0;
  const tilt = isSeated ? 0 : Math.sin(walkPhase) * 0.06;
  const squashY = isSeated ? 1 : 1 - Math.abs(Math.sin(walkPhase)) * 0.035;
  const stretchX = isSeated ? 1 : 1 + Math.abs(Math.sin(walkPhase)) * 0.025;

  ctx.save();
  ctx.translate(x, y);

  // Soft pastel ground shadow
  ctx.fillStyle = 'rgba(65, 45, 28, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const spriteKey = (isSeated && id !== 'boss' ? `${id}_sit` : id) as SpriteKey;
  const img = spriteCache[spriteKey] || spriteCache[id];
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(0, isSeated ? -bob + 4 : -bob);
    ctx.rotate(tilt);
    // Seated sprites are already drawn facing up-right toward the monitor!
    const flipX = isSeated ? 1 : facing < 0 ? -stretchX : stretchX;
    ctx.scale(flipX, squashY);

    const drawH = isSeated ? 64 : 76;
    const aspect = img.naturalWidth / img.naturalHeight;
    const drawW = drawH * aspect;
    ctx.drawImage(img, -drawW / 2, -drawH + 8, drawW, drawH);
    ctx.restore();
  }

  // Carried item held cleanly in front of character
  if (carried) {
    ctx.save();
    ctx.translate(facing * 20, -28 - bob);
    ctx.fillStyle = '#fffaf2';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(carried.icon, 0, 1);
    ctx.restore();
  }

  // Cute name pill below character
  if (label) {
    ctx.font = 'bold 10px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    const w = ctx.measureText(label).width + 12;
    ctx.fillStyle = id === 'boss' ? 'rgba(217, 119, 6, 0.92)' : 'rgba(59, 40, 24, 0.78)';
    drawRoundRect(ctx, -w / 2, 10, w, 15, 7);
    ctx.fill();
    ctx.fillStyle = '#fffaf2';
    ctx.fillText(label, 0, 20.5);
  }

  ctx.restore();
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  worldRef,
  paused,
  onZoneAction,
  onCounterStandChange,
  onCustomerInteract,
  onCollectCash,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const joystickRef = useRef<{
    active: boolean;
    originX: number;
    originY: number;
    curX: number;
    curY: number;
  }>({ active: false, originX: 0, originY: 0, curX: 0, curY: 0 });

  useEffect(() => {
    preloadSprites();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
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

      // ========== 1. UPDATE SIMULATION ==========
      if (!paused) {
        const p = W.player;
        const speed = 235;
        let vx = 0;
        let vy = 0;

        if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) vy -= 1;
        if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) vy += 1;
        if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) vx -= 1;
        if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) vx += 1;

        if (joystickRef.current.active) {
          const dx = joystickRef.current.curX - joystickRef.current.originX;
          const dy = joystickRef.current.curY - joystickRef.current.originY;
          const dist = Math.hypot(dx, dy);
          if (dist > 10) {
            vx = dx / dist;
            vy = dy / dist;
            p.targetX = null;
            p.targetY = null;
          }
        } else if (vx !== 0 || vy !== 0) {
          const len = Math.hypot(vx, vy);
          vx /= len;
          vy /= len;
          p.targetX = null;
          p.targetY = null;
        } else if (p.targetX !== null && p.targetY !== null) {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 6) {
            vx = dx / dist;
            vy = dy / dist;
          } else {
            p.targetX = null;
            p.targetY = null;
          }
        }

        if (vx !== 0 || vy !== 0) {
          p.x = Math.max(64, Math.min(WORLD_W - 64, p.x + vx * speed * dt));
          p.y = Math.max(118, Math.min(WORLD_H - 54, p.y + vy * speed * dt));
          if (Math.abs(vx) > 0.1) p.facing = vx > 0 ? 1 : -1;
          p.walkPhase += dt * 13;
        }

        // Smooth camera follow
        const targetCamX = Math.max(0, Math.min(Math.max(0, WORLD_W - viewW), p.x - viewW / 2));
        const targetCamY = Math.max(0, Math.min(Math.max(0, WORLD_H - viewH), p.y - viewH / 2));
        W.camera.x += (targetCamX - W.camera.x) * Math.min(1, dt * 8);
        W.camera.y += (targetCamY - W.camera.y) * Math.min(1, dt * 8);

        // Update Customers along waypoints (no walking through desks!)
        for (const c of W.customers) {
          if (c.wrongCooldown > 0) c.wrongCooldown = Math.max(0, c.wrongCooldown - dt);

          if (c.waypoints.length > 0) {
            const wp = c.waypoints[0];
            const dx = wp.x - c.x;
            const dy = wp.y - c.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 5) {
              const cSpeed = 135;
              c.x += (dx / dist) * cSpeed * dt;
              c.y += (dy / dist) * cSpeed * dt;
              if (Math.abs(dx) > 1) c.facing = dx > 0 ? 1 : -1;
              c.walkPhase += dt * 10;
            } else {
              c.x = wp.x;
              c.y = wp.y;
              c.waypoints.shift();
              if (c.waypoints.length === 0) {
                if (c.state === 'entering') {
                  c.state = 'at_counter';
                  c.facing = 1;
                } else if (c.state === 'walking_to_pc') {
                  c.state = 'seated';
                  c.facing = 1;
                }
              }
            }
          }
        }

        // Check if Boss is standing on Counter Pad (reactive state, no soft-lock!)
        const distCounter = Math.hypot(p.x - COUNTER_PAD.x, p.y - COUNTER_PAD.y);
        const nowOnCounter = distCounter <= 46;
        if (nowOnCounter !== p.onCounterPad) {
          p.onCounterPad = nowOnCounter;
          onCounterStandChange(nowOnCounter);
        }

        // Check Standing-on-Zones (Kitchen, Toolbox, Trash, Build Pads)
        const zones = getWorldZones(W.pcs, W.unlockedMilkTea).filter((z) => z.kind !== 'counter');
        let activeZone: ZoneDef | null = null;
        for (const z of zones) {
          if (Math.hypot(p.x - z.x, p.y - z.y) <= z.radius) {
            activeZone = z;
            break;
          }
        }

        if (activeZone) {
          if (p.standZoneId !== activeZone.id) {
            p.standZoneId = activeZone.id;
            p.standProgress = 0;
          } else {
            const chargeSpeed = activeZone.kind.startsWith('build_') ? 1.2 : 2.3;
            p.standProgress = Math.min(1, p.standProgress + dt * chargeSpeed);
            if (p.standProgress >= 1) {
              p.standProgress = 0;
              p.standZoneId = `${activeZone.id}_done`;
              onZoneAction(activeZone);
            }
          }
        } else {
          p.standZoneId = null;
          p.standProgress = 0;
        }

        // Check proximity to seated customers who need food or repair (validates BOTH right AND wrong item!)
        if (p.carried) {
          for (const c of W.customers) {
            if (c.state === 'seated' && (c.wantFood || c.brokenPart) && c.wrongCooldown <= 0) {
              if (Math.hypot(p.x - c.x, p.y - c.y) <= 68) {
                onCustomerInteract(c);
                break;
              }
            }
          }
        }

        // Auto-collect Cash Stacks when walking near them
        for (let i = W.cashStacks.length - 1; i >= 0; i--) {
          const cs = W.cashStacks[i];
          cs.age += dt;
          const dist = Math.hypot(p.x - cs.x, p.y - cs.y);
          if (dist < 66) {
            cs.x += (p.x - cs.x) * Math.min(1, dt * 14);
            cs.y += (p.y - cs.y) * Math.min(1, dt * 14);
            if (dist < 24) {
              onCollectCash(cs.amount);
              W.floatingTexts.push({
                id: `ft_${Date.now()}_${Math.random()}`,
                x: cs.x,
                y: cs.y - 22,
                text: `+${cs.amount}¥`,
                color: '#15803d',
                age: 0,
              });
              W.cashStacks.splice(i, 1);
            }
          }
        }

        // Floating texts
        for (let i = W.floatingTexts.length - 1; i >= 0; i--) {
          W.floatingTexts[i].age += dt;
          W.floatingTexts[i].y -= dt * 36;
          if (W.floatingTexts[i].age > 1.3) {
            W.floatingTexts.splice(i, 1);
          }
        }
      }

      // ========== 2. RENDER WARM PASTEL 2D TOP-DOWN WORLD ==========
      ctx.clearRect(0, 0, viewW, viewH);
      ctx.fillStyle = '#dfd3c3';
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.save();
      const offsetX = viewW > WORLD_W ? (viewW - WORLD_W) / 2 : -W.camera.x;
      const offsetY = viewH > WORLD_H ? (viewH - WORLD_H) / 2 : -W.camera.y;
      ctx.translate(offsetX, offsetY);

      // Room Floor Tiles
      for (let ty = 2; ty < WORLD_H / TILE; ty++) {
        for (let tx = 1; tx < WORLD_W / TILE - 1; tx++) {
          ctx.fillStyle = (tx + ty) % 2 === 0 ? '#f7f1e7' : '#efe6d8';
          ctx.fillRect(tx * TILE, ty * TILE, TILE, TILE);
        }
      }

      // Walls
      ctx.fillStyle = '#e7d5be';
      ctx.fillRect(TILE, 0, WORLD_W - TILE * 2, TILE * 2);
      ctx.fillStyle = '#c8ab8a';
      ctx.fillRect(TILE, TILE * 2 - 8, WORLD_W - TILE * 2, 8);
      ctx.fillStyle = '#cbb396';
      ctx.fillRect(TILE - 12, 0, 12, WORLD_H);
      ctx.fillRect(WORLD_W - TILE, 0, 12, WORLD_H);
      ctx.fillRect(TILE - 12, WORLD_H - 14, WORLD_W - TILE * 2 + 24, 14);

      // Chinatown Neon Signboard
      ctx.fillStyle = '#7f1d1d';
      drawRoundRect(ctx, WORLD_W / 2 - 140, 14, 280, 44, 12);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 18px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏮 网吧小老板 • NET CỎ PHỐ HOA 🏮', WORLD_W / 2, 42);

      // Street Entrance & Welcome Mat
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(WORLD_W / 2 - 58, WORLD_H - 18, 116, 18);
      ctx.fillStyle = '#b91c1c';
      drawRoundRect(ctx, WORLD_W / 2 - 46, WORLD_H - 54, 92, 30, 6);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 12px "Noto Sans SC", sans-serif';
      ctx.fillText('欢迎光临', WORLD_W / 2, WORLD_H - 35);

      // Kitchen & Toolbox Top Shelves
      ctx.fillStyle = '#d9b99b';
      ctx.strokeStyle = '#8b6a4e';
      ctx.lineWidth = 2;
      drawRoundRect(ctx, 84, 72, 412, 40, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5c4028';
      ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('🍜 QUẦY BẾP & NƯỚC (厨房)', 98, 96);

      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#64748b';
      drawRoundRect(ctx, 622, 72, 340, 40, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.fillText('🔧 TỦ ĐỒ NGHỀ SỬA MÁY (工具箱)', 636, 96);

      // Draw Interactive Floor Zones
      const zones = getWorldZones(W.pcs, W.unlockedMilkTea);
      for (const z of zones) {
        const isStanding =
          z.kind === 'counter' ? W.player.onCounterPad : W.player.standZoneId === z.id;
        const isBuild = z.kind.startsWith('build_');

        ctx.save();
        ctx.translate(z.x, z.y);

        ctx.fillStyle = isBuild
          ? W.money >= (z.cost || 0)
            ? 'rgba(34, 197, 94, 0.24)'
            : 'rgba(148, 163, 184, 0.22)'
          : z.kind === 'counter'
          ? isStanding
            ? 'rgba(245, 158, 11, 0.38)'
            : 'rgba(245, 158, 11, 0.2)'
          : z.kind === 'trash'
          ? 'rgba(239, 68, 68, 0.16)'
          : 'rgba(56, 189, 248, 0.18)';

        ctx.strokeStyle = isBuild
          ? W.money >= (z.cost || 0)
            ? '#16a34a'
            : '#94a3b8'
          : z.kind === 'counter'
          ? '#d97706'
          : z.kind === 'trash'
          ? '#dc2626'
          : '#0284c7';

        ctx.lineWidth = isStanding ? 3.5 : 2;
        ctx.setLineDash(isBuild ? [5, 4] : []);
        drawRoundRect(ctx, -z.radius + 4, -24, (z.radius - 4) * 2, 48, 12);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        if (isStanding && z.kind !== 'counter' && W.player.standProgress > 0) {
          ctx.fillStyle = isBuild ? 'rgba(34, 197, 94, 0.45)' : 'rgba(245, 158, 11, 0.45)';
          const fillW = (z.radius - 4) * 2 * W.player.standProgress;
          drawRoundRect(ctx, -z.radius + 4, -24, fillW, 48, 12);
          ctx.fill();
        }

        ctx.textAlign = 'center';
        ctx.font = '17px sans-serif';
        ctx.fillText(z.icon, 0, -4);
        ctx.fillStyle = '#3b2818';
        ctx.font = 'bold 11px "Noto Sans SC", sans-serif';
        ctx.fillText(z.hanzi, 0, 10);
        ctx.fillStyle = isBuild ? '#15803d' : '#6b5344';
        ctx.font = 'bold 9.5px "Be Vietnam Pro", sans-serif';
        ctx.fillText(isBuild ? `${z.cost}¥` : z.label, 0, 21);
        ctx.restore();
      }

      // Draw Cash Stacks on the floor
      for (const cs of W.cashStacks) {
        const bounce = Math.sin(cs.age * 5) * 3;
        ctx.save();
        ctx.translate(cs.x, cs.y + bounce);
        ctx.fillStyle = '#22c55e';
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 2;
        drawRoundRect(ctx, -15, -9, 30, 18, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`¥${cs.amount}`, 0, 4);
        ctx.restore();
      }

      // Click-to-walk target ring
      if (W.player.targetX !== null && W.player.targetY !== null) {
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(W.player.targetX, W.player.targetY, 10 + Math.sin(now * 0.01) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Depth-sorted Furniture + Characters (Counter, PC Desks, Boss, Customers)
      const renderables: Array<{ y: number; draw: () => void }> = [];

      // Reception Counter Desk (in front of Boss pad at y=336)
      renderables.push({
        y: 336,
        draw: () => {
          const counterImg = spriteCache.counter;
          if (counterImg && counterImg.complete && counterImg.naturalWidth > 0) {
            ctx.drawImage(counterImg, 136, 294, 132, 86);
          }
        },
      });

      // Unlocked PC Desks + Live Countdown Bars
      const deskImg = spriteCache.pc_desk;
      for (const pc of W.pcs) {
        if (!pc.unlocked) continue;
        const occupant = W.customers.find((c) => c.uid === pc.occupantUid);
        renderables.push({
          y: pc.y + 18,
          draw: () => {
            ctx.save();
            ctx.translate(pc.x, pc.y);

            ctx.fillStyle = 'rgba(65, 45, 28, 0.14)';
            ctx.beginPath();
            ctx.ellipse(0, 34, 46, 16, 0, 0, Math.PI * 2);
            ctx.fill();

            if (deskImg && deskImg.complete && deskImg.naturalWidth > 0) {
              ctx.drawImage(deskImg, -52, -52, 104, 124);
            }

            // PC # Badge
            ctx.fillStyle = pc.brokenPart ? '#e11d48' : pc.occupantUid ? '#0284c7' : '#5c4028';
            drawRoundRect(ctx, 22, -46, 28, 18, 6);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`#${pc.id}`, 36, -34);

            // Live session timer bar above occupied monitor!
            if (occupant && occupant.state === 'seated') {
              const pct = Math.max(0, 1 - occupant.seatedTimer / occupant.maxSeatedTime);
              ctx.fillStyle = 'rgba(30, 41, 59, 0.75)';
              drawRoundRect(ctx, -32, -54, 50, 7, 3);
              ctx.fill();
              ctx.fillStyle = pc.brokenPart ? '#ef4444' : '#38bdf8';
              drawRoundRect(ctx, -31, -53, 48 * pct, 5, 2);
              ctx.fill();
            }

            if (pc.brokenPart) {
              ctx.font = '20px sans-serif';
              ctx.fillText('⚡', -30, -34);
            }
            ctx.restore();
          },
        });
      }

      // Boss Character
      renderables.push({
        y: W.player.y,
        draw: () =>
          drawChibiCharacter(
            ctx,
            W.player.x,
            W.player.y,
            'boss',
            W.player.walkPhase,
            W.player.facing,
            false,
            W.player.carried,
            'Chủ quán (老板)'
          ),
      });

      // Customers
      for (const c of W.customers) {
        const arch = CUSTOMER_ARCHETYPES[c.archetypeId];
        renderables.push({
          y: c.y,
          draw: () => {
            drawChibiCharacter(
              ctx,
              c.x,
              c.y,
              c.archetypeId,
              c.walkPhase,
              c.facing,
              c.state === 'seated',
              null,
              arch.nameVi
            );

            // Patience mini-bar for waiting customers
            if (c.state === 'at_counter' || (c.state === 'seated' && (c.wantFood || c.brokenPart))) {
              const pPct = Math.max(0, c.patience / c.maxPatience);
              ctx.fillStyle = 'rgba(30, 41, 59, 0.7)';
              drawRoundRect(ctx, c.x - 20, c.y - 78, 40, 5, 2);
              ctx.fill();
              ctx.fillStyle = pPct > 0.45 ? '#22c55e' : pPct > 0.2 ? '#f59e0b' : '#ef4444';
              drawRoundRect(ctx, c.x - 19, c.y - 77, 38 * pPct, 3, 1.5);
              ctx.fill();

              // Floating Chinese Speech Bubble
              const bx = c.x;
              const by = c.y - 104;
              const bubbleText = `${!W.hideIcons || c.hintUsed ? c.speechIcon + ' ' : ''}${c.speechHanzi}`;
              ctx.font = 'bold 13px "Noto Sans SC", sans-serif';
              const tw = Math.max(94, ctx.measureText(bubbleText).width + 24);
              const bh = !W.hidePinyin || c.hintUsed ? 42 : 28;

              ctx.fillStyle = c.brokenPart ? '#fff1f2' : '#ffffff';
              ctx.strokeStyle = c.brokenPart ? '#e11d48' : '#d97706';
              ctx.lineWidth = 2;
              drawRoundRect(ctx, bx - tw / 2, by - bh / 2, tw, bh, 10);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = c.brokenPart ? '#be123c' : '#1e293b';
              ctx.textAlign = 'center';
              ctx.fillText(bubbleText, bx, by - (bh > 30 ? 3 : -4));

              if (!W.hidePinyin || c.hintUsed) {
                ctx.fillStyle = '#b45309';
                ctx.font = '600 10px "Be Vietnam Pro", sans-serif';
                ctx.fillText(c.speechPinyin, bx, by + 12);
              }
            }
          },
        });
      }

      renderables.sort((a, b) => a.y - b.y);
      renderables.forEach((r) => r.draw());

      // Floating +¥ texts
      for (const ft of W.floatingTexts) {
        ctx.globalAlpha = Math.max(0, 1 - ft.age / 1.3);
        ctx.fillStyle = ft.color;
        ctx.font = '900 16px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      // Virtual Joystick
      if (joystickRef.current.active) {
        const j = joystickRef.current;
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(j.originX, j.originY, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const dx = j.curX - j.originX;
        const dy = j.curY - j.originY;
        const dist = Math.min(30, Math.hypot(dx, dy));
        const ang = Math.atan2(dy, dx);
        ctx.fillStyle = 'rgba(217, 119, 6, 0.85)';
        ctx.beginPath();
        ctx.arc(j.originX + Math.cos(ang) * dist, j.originY + Math.sin(ang) * dist, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [worldRef, paused, onZoneAction, onCounterStandChange, onCustomerInteract, onCollectCash]);

  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerDownPos.current = { x, y };
    joystickRef.current = { active: false, originX: x, originY: y, curX: x, curY: y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerDownPos.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (Math.hypot(x - pointerDownPos.current.x, y - pointerDownPos.current.y) > 16) {
      joystickRef.current.active = true;
      joystickRef.current.curX = x;
      joystickRef.current.curY = y;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!joystickRef.current.active && pointerDownPos.current) {
      const W = worldRef.current;
      const offsetX = rect.width > WORLD_W ? (rect.width - WORLD_W) / 2 : -W.camera.x;
      const offsetY = rect.height > WORLD_H ? (rect.height - WORLD_H) / 2 : -W.camera.y;
      W.player.targetX = Math.max(64, Math.min(WORLD_W - 64, x - offsetX));
      W.player.targetY = Math.max(118, Math.min(WORLD_H - 54, y - offsetY));
    }

    pointerDownPos.current = null;
    joystickRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="w-full h-full block touch-none select-none cursor-pointer"
    />
  );
};

export { MENU_ITEMS, REPAIR_PARTS };
