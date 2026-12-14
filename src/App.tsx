import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  FileSignature,
  Wrench,
  Volume2,
  VolumeX,
  MessageCircle,
  PenTool,
  Play,
  RotateCcw,
  Turtle,
  Award,
  Flame,
  Headphones,
  Mic,
  Eye,
  Users,
  Calendar,
  Zap,
  Building2,
  GraduationCap,
} from 'lucide-react';
import {
  FACTORY_BRANCHES,
  FactoryBranch,
  HR_EVENTS,
  HrEventScenario,
  NEGOTIATION_SCENARIOS,
  NegotiationScenario,
  XRAY_CASES,
  XRayCase,
} from './data/deepSystemsData';
import {
  ChineseAcademyModal,
  FactorySwitcherModal,
  HrEventModal,
  NegotiationBattleModal,
  StaffManagementModal,
  XRayInspectionModal,
} from './components/DeepGameplayModals';
import { PwaInstallButton } from './components/PwaInstallButton';
import { LandscapeGuard } from './components/LandscapeGuard';
import {
  getChapterForDay,
  getDailyKpiTarget,
  getTodayDateStr,
  MORNING_BRIEFINGS,
} from './data/learningExpansion';
import {
  CanteenOrderModal,
  ContainerExportModal,
  EndOfDayModal,
  MorningBriefingModal,
  QuickStudyDrillModal,
} from './components/LearningHubModals';
import {
  ALARMS,
  FACTORY_WECHAT_TASKS,
  getNextRank,
  getRankForXp,
  getSkillLevelFromXp,
  INITIAL_STAGE_UPGRADES,
  OEM_CONTRACTS,
  SUPPLY_ITEMS,
} from './data/factoryCurriculum';
import {
  ActiveContract,
  AlarmTypeId,
  CareerRank,
  FactoryWeChatTask,
  OEMContract,
  SkillsState,
  SkillType,
  StageUpgrade,
  VocabMastery,
} from './types/factory';
import { playSfx, speakChinese } from './utils/speech';
import {
  AIWorker,
  CarriedStack,
  FactoryCanvas,
  FactoryWorldRef,
  FactoryZone,
  INITIAL_STATIONS,
  spawnParticles,
  StageStation,
  StationId,
} from './game/FactoryCanvas';
import {
  ContractModal,
  FactoryHanziModal,
  FactoryNotebookModal,
  FactoryWeChatModal,
  InterviewModal,
  PromotionModal,
  SpeakingReportModal,
  StageUpgradesModal,
} from './components/FactoryModals';

const STORAGE_KEY = 'electronics_factory_20assets_v4';

const INITIAL_SKILLS: SkillsState = {
  listening: { xp: 0, level: 1, completed: 0, correct: 0 },
  speaking: { xp: 0, level: 1, completed: 0, correct: 0 },
  reading: { xp: 0, level: 1, completed: 0, correct: 0 },
  writing: { xp: 0, level: 1, completed: 0, correct: 0 },
};

function makeWorker(id: string): AIWorker | null {
  if (id === 'staff_material') {
    return {
      id: 'w_material', nameVi: 'Tiểu Mỹ', nameZh: '物料员', spriteKey: 'worker_material', role: 'material',
      x: 200, y: 260, targetX: 200, targetY: 260, facing: 1, walkPhase: 0, carried: null, taskPhase: 'idle', fromStation: null, toStation: null,
    };
  }
  if (id === 'staff_smt') {
    return {
      id: 'w_smt', nameVi: 'A Cường', nameZh: 'SMT技术员', spriteKey: 'worker_smt', role: 'smt',
      x: 560, y: 445, targetX: 560, targetY: 445, facing: 1, walkPhase: 0, carried: null, taskPhase: 'idle', fromStation: null, toStation: null,
    };
  }
  if (id === 'staff_qc') {
    return {
      id: 'w_qc', nameVi: 'Chị Lệ', nameZh: 'QC品检', spriteKey: 'worker_qc', role: 'qc',
      x: 1055, y: 455, targetX: 1055, targetY: 455, facing: -1, walkPhase: 0, carried: null, taskPhase: 'idle', fromStation: null, toStation: null,
    };
  }
  if (id === 'staff_te') {
    return {
      id: 'w_te', nameVi: 'A Minh', nameZh: 'TE工程师', spriteKey: 'worker_te', role: 'te',
      x: 590, y: 665, targetX: 590, targetY: 665, facing: 1, walkPhase: 0, carried: null, taskPhase: 'idle', fromStation: null, toStation: null,
    };
  }
  return null;
}

export default function App() {
  const [phase, setPhase] = useState<'title' | 'interview' | 'playing'>('title');
  const [gameMode, setGameMode] = useState<'career' | 'founder'>('founder');
  const [day, setDay] = useState(1);
  const [dailyStreak, setDailyStreak] = useState(1);
  const [boardsToday, setBoardsToday] = useState(0);
  const [moneyToday, setMoneyToday] = useState(0);
  const [practicedToday, setPracticedToday] = useState<string[]>([]);
  const [money, setMoney] = useState(120);
  const [careerXp, setCareerXp] = useState(0);
  const [producedTotal, setProducedTotal] = useState(0);
  const [okTotal, setOkTotal] = useState(5);
  const [ngTotal, setNgTotal] = useState(0);
  const [streak, setStreak] = useState(0);
  const [skills, setSkills] = useState<SkillsState>(INITIAL_SKILLS);
  const [masteryMap, setMasteryMap] = useState<Record<string, VocabMastery>>({});
  const [upgrades, setUpgrades] = useState<StageUpgrade[]>(INITIAL_STAGE_UPGRADES);
  const [activeContract, setActiveContract] = useState<ActiveContract | null>(null);
  const [muted, setMuted] = useState(false);

  const [heldItemUi, setHeldItemUi] = useState<CarriedStack | null>(null);
  const [guideText, setGuideText] = useState(
    'Bước 1: Đứng lên ô 🟩 PCB空板 (ôm x3!) → Bê qua dây chuyền SMT: In Thiếc ➔ Gắn Chip ➔ Lò Hàn ➔ Soi AOI!'
  );
  const [activeAlarm, setActiveAlarm] = useState<{
    stationId: StationId;
    alarmId: AlarmTypeId;
    showVi: boolean;
  } | null>(null);
  const [qcInspecting, setQcInspecting] = useState(false);

  const [showUpgrades, setShowUpgrades] = useState(false);
  const [upgradesInitialTab, setUpgradesInitialTab] = useState<'all' | 'staff'>('all');
  const [showContracts, setShowContracts] = useState(false);
  const [showNotebook, setShowNotebook] = useState(false);
  const [showSpeakingReport, setShowSpeakingReport] = useState(false);
  const [showQuickDrill, setShowQuickDrill] = useState(false);
  const [showMorningBriefing, setShowMorningBriefing] = useState(false);
  const [showEndOfDay, setShowEndOfDay] = useState(false);
  const [showCanteenModal, setShowCanteenModal] = useState(false);
  const [showContainerModal, setShowContainerModal] = useState(false);
  const [ateLunchToday, setAteLunchToday] = useState(false);
  const [containerFill, setContainerFill] = useState(0);
  const [containersExported, setContainersExported] = useState(0);
  const [factoryTier, setFactoryTier] = useState<1 | 2 | 3>(1);
  const [unlockedFactories, setUnlockedFactories] = useState<number[]>([1]);
  const [staffLevels, setStaffLevels] = useState<Record<string, number>>({});
  const [teamMood, setTeamMood] = useState(85);
  const [rushTimeLeft, setRushTimeLeft] = useState(0);
  const [pendingEvent, setPendingEvent] = useState<{
    kind: 'negotiation' | 'xray' | 'hr' | 'rush';
    label: string;
  } | null>(null);
  const [showFactorySwitcher, setShowFactorySwitcher] = useState(false);
  const [showStaffMgmt, setShowStaffMgmt] = useState(false);
  const [showAcademy, setShowAcademy] = useState(false);
  const [activeNegotiation, setActiveNegotiation] = useState<NegotiationScenario | null>(null);
  const [activeXRay, setActiveXRay] = useState<XRayCase | null>(null);
  const [activeHrEvent, setActiveHrEvent] = useState<HrEventScenario | null>(null);
  const [promotedRank, setPromotedRank] = useState<CareerRank | null>(null);
  const [writingModal, setWritingModal] = useState<{ open: boolean; char?: string }>({ open: false });
  const [pendingWeChat, setPendingWeChat] = useState<FactoryWeChatTask | null>(null);
  const [showWeChat, setShowWeChat] = useState(false);
  const [toast, setToast] = useState<{ text: string; tone: 'ok' | 'err' | 'info' } | null>(null);

  const currentRank = getRankForXp(careerXp);
  const nextRank = getNextRank(currentRank.level);
  const yieldPct = Math.round((okTotal / Math.max(1, okTotal + ngTotal)) * 100);
  const rankProgressPct = nextRank
    ? Math.min(100, Math.round(((careerXp - currentRank.minCareerXp) / Math.max(1, nextRank.minCareerXp - currentRank.minCareerXp)) * 100))
    : 100;

  const worldRef = useRef<FactoryWorldRef>({
    mode: 'founder',
    player: {
      x: 275,
      y: 295,
      targetX: null,
      targetY: null,
      facing: 1,
      walkPhase: 0,
      carried: null,
      standZoneId: null,
      standProgress: 0,
      zoneTriggered: false,
      interactCooldown: 0,
      emote: null,
    },
    stations: INITIAL_STATIONS.map((s) => ({ ...s })),
    autoBeltSMT: false,
    autoBeltFATP: false,
    workers: [],
    cashBundles: [],
    floatTexts: [],
    particles: [],
    screenShake: 0,
    bossQuote: { zh: '欢迎入职！加油！', timer: 4 },
    beltOffset: 0,
    speedMult: 1,
    money: 60,
    hidePinyin: false,
    hideIcons: false,
    unlockedUpgrades: [],
    containerFill: 0,
    factoryTier: 1,
    rushOrderActive: false,
    kanban: {
      rankCode: 'OP',
      rankZh: '产线作业员',
      producedOk: 0,
      targetQty: 12,
      yieldPct: 100,
    },
  });

  useEffect(() => {
    const W = worldRef.current;
    W.mode = gameMode;
    W.money = money;
    W.kanban = {
      rankCode: currentRank.code,
      rankZh: currentRank.titleZh,
      producedOk: activeContract ? activeContract.producedOk : producedTotal,
      targetQty: activeContract ? activeContract.contract.targetQty : 12,
      yieldPct,
    };
    const purchased = upgrades.filter((u) => u.purchased).map((u) => u.id);
    W.unlockedUpgrades = purchased;
    W.containerFill = containerFill;
    W.factoryTier = factoryTier;
    W.rushOrderActive = rushTimeLeft > 0;
    const branch = FACTORY_BRANCHES.find((b) => b.tier === factoryTier) || FACTORY_BRANCHES[0];
    const totalStaffExtraLv = Object.values(staffLevels).reduce((sum, lv) => sum + Math.max(0, lv - 1), 0);
    const moodSpeedMult = teamMood >= 80 ? 1.2 : teamMood < 45 ? 0.85 : 1;
    W.speedMult =
      branch.speedMult *
      moodSpeedMult *
      (1 + totalStaffExtraLv * 0.04) *
      (purchased.includes('up_auto_loader') ? 1.35 : 1) *
      (purchased.includes('up_highspeed_smt') ? 1.25 : 1) *
      (purchased.includes('up_laser_qr') ? 1.15 : 1) *
      (purchased.includes('up_robot_screw') ? 1.25 : 1) *
      (purchased.includes('staff_me') ? 1.2 : 1) *
      (ateLunchToday ? 1.25 : 1);
    W.hideIcons = skills.reading.level >= 4;
    W.hidePinyin = skills.reading.level >= 6;
  }, [money, currentRank, activeContract, producedTotal, yieldPct, upgrades, skills.reading.level, containerFill, ateLunchToday, factoryTier, rushTimeLeft, staffLevels, teamMood]);

  // Load saved progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.day === 'number') setDay(p.day);
        if (typeof p.money === 'number') setMoney(p.money);
        if (typeof p.careerXp === 'number') setCareerXp(p.careerXp);
        // Track real-world calendar Daily Streak!
        const today = getTodayDateStr();
        if (p.lastPlayDate) {
          if (p.lastPlayDate === today) {
            setDailyStreak(p.dailyStreak || 1);
          } else {
            const prevD = new Date(p.lastPlayDate);
            const diffDays = Math.round((new Date(today).getTime() - prevD.getTime()) / 86400000);
            setDailyStreak(diffDays === 1 ? (p.dailyStreak || 1) + 1 : 1);
          }
        }
        if (p.skills) setSkills(p.skills);
        if (p.masteryMap) setMasteryMap(p.masteryMap);
        if (p.upgrades) {
          const savedMap = new Map<string, boolean>(
            p.upgrades.map((u: StageUpgrade) => [u.id, Boolean(u.purchased)])
          );
          const mergedUpgrades = INITIAL_STAGE_UPGRADES.map((u) => ({
            ...u,
            purchased: savedMap.get(u.id) ?? false,
          }));
          setUpgrades(mergedUpgrades);
          const bought: string[] = mergedUpgrades.filter((u) => u.purchased).map((u) => u.id);
          worldRef.current.workers = bought.map(makeWorker).filter(Boolean) as AIWorker[];
        }
        if (typeof p.containerFill === 'number') setContainerFill(p.containerFill);
        if (typeof p.containersExported === 'number') setContainersExported(p.containersExported);
        if (p.factoryTier === 1 || p.factoryTier === 2 || p.factoryTier === 3) setFactoryTier(p.factoryTier);
        if (Array.isArray(p.unlockedFactories)) setUnlockedFactories(p.unlockedFactories);
        if (p.staffLevels && typeof p.staffLevels === 'object') setStaffLevels(p.staffLevels);
        if (typeof p.teamMood === 'number') setTeamMood(p.teamMood);
        if (p.unlockedStations) {
          worldRef.current.stations = worldRef.current.stations.map((s) => ({
            ...s,
            unlocked: s.unlocked || p.unlockedStations.includes(s.id),
          }));
        }
        if (p.autoBeltSMT) worldRef.current.autoBeltSMT = true;
        if (p.autoBeltFATP) worldRef.current.autoBeltFATP = true;
      }
    } catch {
      // ignore
    }
  }, []);

  // Auto-save
  useEffect(() => {
    if (phase !== 'playing') return;
    try {
      const unlockedStations = worldRef.current.stations.filter((s) => s.unlocked).map((s) => s.id);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          day,
          dailyStreak,
          lastPlayDate: getTodayDateStr(),
          money,
          careerXp,
          skills,
          masteryMap,
          upgrades,
          containerFill,
          containersExported,
          factoryTier,
          unlockedFactories,
          staffLevels,
          teamMood,
          unlockedStations,
          autoBeltSMT: worldRef.current.autoBeltSMT,
          autoBeltFATP: worldRef.current.autoBeltFATP,
        })
      );
    } catch {
      // ignore
    }
  }, [phase, day, dailyStreak, money, careerXp, skills, masteryMap, upgrades, containerFill, containersExported, factoryTier, unlockedFactories, staffLevels, teamMood]);

  const showToast = useCallback((text: string, tone: 'ok' | 'err' | 'info' = 'info') => {
    setToast({ text, tone });
    setTimeout(() => {
      setToast((cur) => (cur?.text === text ? null : cur));
    }, 3200);
  }, []);

  const awardSkillXp = useCallback(
    (skill: SkillType, amount: number) => {
      setSkills((prev) => {
        const cur = prev[skill];
        const nextXp = cur.xp + amount;
        const nextLevel = getSkillLevelFromXp(nextXp);
        if (nextLevel > cur.level) {
          playSfx('levelup', muted);
          showToast(`🎉 Kỹ năng ${skill.toUpperCase()} lên cấp HSK ${nextLevel}!`, 'ok');
        }
        return {
          ...prev,
          [skill]: { xp: nextXp, level: nextLevel, completed: cur.completed + 1, correct: cur.correct + 1 },
        };
      });
    },
    [muted, showToast]
  );

  const awardCareerXp = useCallback(
    (amount: number) => {
      setCareerXp((prev) => {
        const oldRank = getRankForXp(prev);
        const next = prev + amount;
        const newRank = getRankForXp(next);
        if (newRank.level > oldRank.level) {
          playSfx('levelup', muted);
          worldRef.current.screenShake = 8;
          spawnParticles(worldRef.current, worldRef.current.player.x, worldRef.current.player.y - 40, 28, ['#fbbf24', '#38bdf8', '#22c55e', '#f472b6'], 150, 'rect');
          setPromotedRank(newRank);
        }
        return next;
      });
    },
    [muted]
  );

  const recordVocab = useCallback((ids: string[], ok = true) => {
    setMasteryMap((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        const cur = next[id] || { mastery: 0, seen: 0, correct: 0 };
        next[id] = {
          mastery: Math.max(0, Math.min(100, cur.mastery + (ok ? 18 : -6))),
          seen: cur.seen + 1,
          correct: cur.correct + (ok ? 1 : 0),
        };
      }
      return next;
    });
  }, []);

  const anyModalOpen =
    phase !== 'playing' ||
    showUpgrades ||
    showContracts ||
    showNotebook ||
    showSpeakingReport ||
    showQuickDrill ||
    showMorningBriefing ||
    showEndOfDay ||
    showCanteenModal ||
    showContainerModal ||
    showFactorySwitcher ||
    showStaffMgmt ||
    showAcademy ||
    Boolean(activeNegotiation) ||
    Boolean(activeXRay) ||
    Boolean(activeHrEvent) ||
    Boolean(promotedRank) ||
    writingModal.open ||
    showWeChat;

  useEffect(() => {
    if (anyModalOpen) return;
    const timer = setInterval(() => {
      setActiveContract((prev) => {
        if (!prev) return null;
        if (prev.timeLeft <= 1) {
          playSfx('error', muted);
          showToast('⏰ Hết hạn giao hợp đồng (交期)! Qua Văn phòng ký hợp đồng mới nhé!', 'err');
          return null;
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });

      setPendingWeChat((prev) => {
        if (prev) return prev;
        if (Math.random() < 0.035) {
          playSfx('ding', muted);
          return FACTORY_WECHAT_TASKS[Math.floor(Math.random() * FACTORY_WECHAT_TASKS.length)];
        }
        return null;
      });

      setRushTimeLeft((t) => (t > 0 ? t - 1 : 0));

      setPendingEvent((prev) => {
        if (prev) return prev;
        if (Math.random() < 0.045) {
          playSfx('ding', muted);
          const pool: Array<{ kind: 'negotiation' | 'xray' | 'hr' | 'rush'; label: string }> = [
            { kind: 'negotiation', label: '🤝 Đàm Phán VIP!' },
            { kind: 'xray', label: '☢️ Soi X-Ray BGA!' },
            { kind: 'hr', label: '💬 Nhân Sự Báo Cáo!' },
            { kind: 'rush', label: '⚡ Đơn Gấp x3 (45s)!' },
          ];
          return pool[Math.floor(Math.random() * pool.length)];
        }
        return null;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [anyModalOpen, muted, showToast]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      const c = worldRef.current.player.carried;
      setHeldItemUi((prev) => {
        if (!c && !prev) return prev;
        if (c && prev && c.id === prev.id && c.count === prev.count) return prev;
        return c ? { ...c } : null;
      });
    }, 150);
    return () => clearInterval(id);
  }, [phase]);

  const completeShipBoards = useCallback(
    (kind: string, count = 1) => {
      const W = worldRef.current;
      const priceMap: Record<string, number> = {
        pcb_printed: 14,
        pcb_mounted: 22,
        pcb_reflowed: 30,
        smt_ok: 42,
        assy_done: 58,
        te_pass: 78,
        fqc_pass: 105,
      };
      const basePrice = priceMap[kind] ?? 35;
      const hasUp = (id: string) => upgrades.some((u) => u.id === id && u.purchased);
      const branch = FACTORY_BRANCHES.find((b) => b.tier === factoryTier) || FACTORY_BRANCHES[0];
      const staffRevLv = ((staffLevels['staff_te'] || 1) - 1) * 0.12 + ((staffLevels['staff_ie'] || 1) - 1) * 0.12;
      const rushMult = rushTimeLeft > 0 ? 3.0 : 1;
      const revMult =
        branch.revMult *
        rushMult *
        (1 + staffRevLv) *
        (hasUp('up_pneumatic_fixture') ? 1.25 : 1) *
        (hasUp('up_spi_3d') ? 1.2 : 1) *
        (hasUp('up_xray_bga') ? 1.35 : 1) *
        (hasUp('up_rf_5g') ? 1.45 : 1) *
        (hasUp('up_wave_solder') ? 1.6 : 1) *
        (hasUp('staff_ie') ? 1.25 : 1);
      const eachEarned = Math.round(basePrice * revMult);

      setContainerFill((prev) => {
        const next = Math.min(6, prev + count);
        if (prev < 6 && next >= 6) {
          showToast('🚚 Container đã đầy 6/6 kiện! Ra Khu 6 Cổng Xưởng xuất Hải Quan nhận thưởng lớn!', 'ok');
        }
        return next;
      });

      setProducedTotal((n) => n + count);
      setOkTotal((n) => n + count);
      setStreak((s) => s + count);
      setMoneyToday((m) => m + eachEarned * count);
      setPracticedToday((p) => [...p, 'liangpin', 'channeng']);
      setBoardsToday((prev) => {
        const next = prev + count;
        const kpi = getDailyKpiTarget(day);
        if (prev < kpi && next >= kpi) {
          setTimeout(() => setShowEndOfDay(true), 1200);
        }
        return next;
      });

      for (let i = 0; i < count; i++) {
        W.cashBundles.push({
          id: `ship_${Date.now()}_${i}_${Math.random()}`,
          x: 1090 + (Math.random() * 80 - 20),
          y: 660 + Math.random() * 20,
          amount: eachEarned,
          age: 0,
        });
      }
      spawnParticles(W, 1145, 570, 14 * count, ['#22c55e', '#fbbf24', '#38bdf8'], 125, 'rect');
      W.player.emote = { text: '🔥', timer: 1.6 };
      playSfx('coin', muted);
      if (!muted) speakChinese('出货成功！良品！', 0.94);
      awardCareerXp((kind === 'fqc_pass' ? 28 : kind === 'te_pass' ? 20 : 14) * count);
      awardSkillXp('listening', 10 * count);
      recordVocab(['liangpin', 'channeng'], true);

      setActiveContract((prev) => {
        if (!prev) return null;
        const nextOk = prev.producedOk + count;
        if (nextOk >= prev.contract.targetQty) {
          playSfx('levelup', muted);
          const pmcMult = hasUp('staff_pmc') ? 1.35 : 1;
          const totalBonus = Math.round(prev.contract.bonusMoney * pmcMult);
          setMoney((m) => m + totalBonus);
          awardCareerXp(55);
          showToast(`🎉 HOÀN THÀNH HỢP ĐỒNG ${prev.contract.productZh}! Thưởng +${totalBonus}¥!`, 'ok');
          return null;
        }
        return { ...prev, producedOk: nextOk };
      });

      setGuideText(
        gameMode === 'founder'
          ? 'Tuyệt vời! Nhặt tiền 💰 để mua thêm máy mới trên sàn & ký Hợp đồng lớn hơn!'
          : 'Xuất hàng thành công! Nhặt thưởng KPI 💰 để thăng chức lên cấp bậc tiếp theo!'
      );
    },
    [upgrades, muted, gameMode, day, factoryTier, staffLevels, rushTimeLeft, awardCareerXp, awardSkillXp, recordVocab, showToast]
  );

  const handleStationFinished = useCallback(
    (st: StageStation) => {
      playSfx('ding', muted);
      if (st.id === 'printer') {
        setGuideText('⬜ Đã in kem thiếc xong! Nhặt ⬜ từ Máy In Thiếc → Bê sang Máy Gắn Chip (高速贴片机)!');
      } else if (st.id === 'mounter') {
        setGuideText('🟨 Đã gắn chip SMT xong! Nhặt 🟨 → Bê sang Lò Hàn 8 Vùng (回流焊)!');
        if (producedTotal >= 1 && Math.random() < 0.25 && !st.alarm) {
          const alarmId: AlarmTypeId = Math.random() < 0.65 ? 'need_feeder' : 'board_jam';
          st.alarm = alarmId;
          const def = ALARMS[alarmId];
          worldRef.current.screenShake = 6;
          playSfx('error', muted);
          if (!muted) speakChinese(def.hanzi, 0.85);
          setActiveAlarm({ stationId: 'mounter', alarmId, showVi: false });
        }
      } else if (st.id === 'reflow') {
        setGuideText('🟧 Đã nung lò hàn xong! Nhặt 🟧 → Bê sang Máy Soi AOI (AOI检测)!');
      } else if (st.id === 'aoi') {
        const assyOpen = worldRef.current.stations.find((s) => s.id === 'assy')?.unlocked;
        if (!muted) speakChinese('AOI检测通过！', 0.94);
        setGuideText(
          assyOpen
            ? '✅ Đạt SMT! Bê sang Xưởng 2: Lắp Ráp Vỏ (组装工位) hoặc mang thẳng đi Xuất Hàng (35¥)!'
            : '✅ Đạt SMT! Nhặt ✅ SMT良品 mang xuống Pallet Xuất Hàng (包装出货) nhận 35¥/mạch!'
        );
      } else if (st.id === 'assy') {
        setGuideText('📱 Đã lắp vỏ xong! Bê sang Trạm Test TE (TE测试治具)!');
      } else if (st.id === 'te') {
        setGuideText('💎 Đạt Test TE! Bê sang Soi FQC (95¥) hoặc mang ra Pallet Xuất Hàng (65¥)!');
      } else if (st.id === 'fqc') {
        setGuideText('👑 Thành phẩm VIP! Bê sang Pallet Xuất Hàng (包装出货) nhận 95¥/cái!');
      }
    },
    [muted, producedTotal]
  );

  const handleZoneTrigger = useCallback(
    (zone: FactoryZone) => {
      const W = worldRef.current;

      if (zone.kind === 'pickup' && zone.itemId) {
        const sup = SUPPLY_ITEMS.find((s) => s.id === zone.itemId)!;
        const maxStack = sup.id === 'pcb_blank' ? 3 : 1;
        const cur = W.player.carried;

        if (cur && cur.id === sup.id && cur.count < maxStack) {
          cur.count += 1;
        } else {
          W.player.carried = {
            id: sup.id, icon: sup.icon, hanzi: sup.hanzi, nameVi: sup.nameVi, count: 1, maxStack,
          };
        }
        const nextCount = W.player.carried?.count ?? 1;
        playSfx('click', muted);
        spawnParticles(W, zone.x, zone.y - 10, 6, ['#38bdf8', '#22c55e'], 65, 'circle');
        if (!muted && nextCount === 1) speakChinese(sup.hanzi, 0.92);

        if (sup.id === 'pcb_blank') {
          setGuideText(`Đang ôm 🟩 PCB空板 x${nextCount}/3! Bê xuống Máy In Thiếc (锡膏印刷机)!`);
        } else {
          showToast(`📦 Đang cầm ${sup.icon} ${sup.hanzi} (${sup.nameVi}) — Mang tới máy báo đỏ!`, 'info');
        }
      } else if (zone.kind === 'trash') {
        if (W.player.carried) {
          W.player.carried = null;
          playSfx('click', muted);
          showToast('🗑️ Đã cất vật tư lại kho.', 'info');
        }
      } else if (zone.kind === 'ship') {
        const c = W.player.carried;
        const shippable = [
          'pcb_printed',
          'pcb_mounted',
          'pcb_reflowed',
          'smt_ok',
          'assy_done',
          'te_pass',
          'fqc_pass',
        ];
        if (c && shippable.includes(c.id)) {
          const kind = c.id;
          const qty = c.count;
          W.player.carried = null;
          completeShipBoards(kind, qty);
        } else {
          playSfx('error', muted);
          showToast('📦 Hãy gia công mạch qua ít nhất 1 máy trước khi xuất hàng nhé!', 'err');
        }
      } else if (zone.kind === 'office') {
        playSfx('ding', muted);
        W.player.targetX = null;
        W.player.targetY = null;
        setShowContracts(true);
      } else if (zone.kind === 'upgrades') {
        playSfx('ding', muted);
        W.player.targetX = null;
        W.player.targetY = null;
        setUpgradesInitialTab('all');
        setShowUpgrades(true);
      } else if (zone.kind === 'canteen') {
        playSfx('ding', muted);
        W.player.targetX = null;
        W.player.targetY = null;
        setShowCanteenModal(true);
      } else if (zone.kind === 'container') {
        W.player.targetX = null;
        W.player.targetY = null;
        if (containerFill >= 6) {
          playSfx('ding', muted);
          setShowContainerModal(true);
        } else {
          playSfx('click', muted);
          showToast(`🚚 Container đang xếp ${containerFill}/6 kiện! Xuất thêm ${6 - containerFill} mạch nữa để kẹp chì xuất cảng nhé!`, 'info');
        }
      } else if (zone.kind === 'build_station' && zone.stationId && zone.cost) {
        if (W.money >= zone.cost) {
          setMoney((m) => m - zone.cost!);
          const st = W.stations.find((s) => s.id === zone.stationId);
          if (st) st.unlocked = true;
          W.screenShake = 7;
          spawnParticles(W, zone.x, zone.y, 26, ['#7c3aed', '#38bdf8', '#fbbf24'], 140, 'rect');
          playSfx('levelup', muted);
          if (!muted && st) speakChinese(`${st.hanzi}安装完成！`, 0.9);
          awardCareerXp(40);
          showToast(`🎉 Đã mở khóa ${st?.labelVi} (${st?.hanzi})!`, 'ok');
        } else {
          playSfx('error', muted);
          showToast(`Cần ${zone.cost}¥ để mở ${zone.label}!`, 'err');
        }
      } else if (zone.kind === 'build_belt_smt' && zone.cost) {
        if (W.money >= zone.cost) {
          setMoney((m) => m - zone.cost!);
          W.autoBeltSMT = true;
          W.screenShake = 6;
          spawnParticles(W, zone.x, zone.y, 26, ['#38bdf8', '#22c55e', '#fbbf24'], 140, 'rect');
          playSfx('levelup', muted);
          awardCareerXp(45);
          showToast('⚙️ Đã lắp Băng Chuyền Tự Động cho toàn bộ Chuyền SMT!', 'ok');
        } else {
          playSfx('error', muted);
          showToast(`Cần ${zone.cost}¥ để lắp Băng Chuyền SMT!`, 'err');
        }
      } else if (zone.kind === 'build_belt_fatp' && zone.cost) {
        if (W.money >= zone.cost) {
          setMoney((m) => m - zone.cost!);
          W.autoBeltFATP = true;
          W.screenShake = 7;
          spawnParticles(W, zone.x, zone.y, 28, ['#fbbf24', '#7c3aed', '#22c55e'], 145, 'rect');
          playSfx('levelup', muted);
          awardCareerXp(60);
          showToast('⚡ Đã tự động hóa toàn bộ Phân Xưởng 2 (ASSY → TE → FQC → Xuất Hàng)!', 'ok');
        } else {
          playSfx('error', muted);
          showToast(`Cần ${zone.cost}¥ để lắp Băng Chuyền Xưởng 2!`, 'err');
        }
      }
    },
    [muted, containerFill, completeShipBoards, awardCareerXp, showToast]
  );

  const handleStationInteract = useCallback(
    (st: StageStation) => {
      const W = worldRef.current;
      const carried = W.player.carried;

      // 1. Alarm handling
      if (st.alarm) {
        const def = ALARMS[st.alarm];
        if (def.requiredSupply === null) {
          setQcInspecting(true);
          return;
        }
        if (carried && carried.id === def.requiredSupply) {
          st.alarm = null;
          W.player.carried = null;
          W.player.interactCooldown = 0.7;
          W.player.emote = { text: '👍', timer: 1.5 };
          spawnParticles(W, st.x, st.y - 20, 18, ['#22c55e', '#fbbf24', '#38bdf8'], 115, 'rect');
          playSfx('repair', muted);
          setMoney((m) => m + def.rewardMoney);
          awardCareerXp(def.careerXp);
          awardSkillXp('listening', 16);
          awardSkillXp('reading', 14);
          recordVocab(def.vocabIds, true);
          setActiveAlarm(null);
          showToast(`🔧 Xử lý chuẩn "${def.hanzi}"! +${def.rewardMoney}¥`, 'ok');
          return;
        } else {
          W.player.interactCooldown = 1.8;
          W.screenShake = 4;
          playSfx('error', muted);
          if (!muted) speakChinese(def.hanzi, 0.85);
          showToast(`🚨 Máy đang báo đỏ: "${def.hanzi}" — Lấy đúng vật tư ở Kho sửa trước!`, 'err');
          return;
        }
      }

      // 2. Drop off matching INPUT stack!
      if (carried && carried.id === st.accepts) {
        const qty = carried.count;
        W.player.carried = null;
        W.player.interactCooldown = 0.45;
        // Occasional real AOI QC defect check!
        if (st.id === 'aoi' && producedTotal >= 1 && Math.random() < 0.24) {
          st.alarm = 'qc_defect';
          st.inputQueue += Math.max(0, qty - 1);
          const def = ALARMS.qc_defect;
          W.screenShake = 5;
          playSfx('error', muted);
          if (!muted) speakChinese(def.hanzi, 0.86);
          setActiveAlarm({ stationId: 'aoi', alarmId: 'qc_defect', showVi: false });
          setQcInspecting(true);
          return;
        }
        st.inputQueue += qty;
        playSfx('cook', muted);
        spawnParticles(W, st.x, st.y - 16, 8, ['#22c55e', '#38bdf8'], 75, 'circle');
        if (!muted) speakChinese(`${st.hanzi}开机！`, 0.94);
        setGuideText(`⏳ Đã nạp ${qty} mạch vào ${st.labelVi} (${st.hanzi})...`);
        return;
      }

      // 3. Pick up OUTPUT stack (up to 3 at once!)
      if (st.outputCount > 0) {
        const out = st.produces;
        const canAdd = !carried || (carried.id === out.id && carried.count < 3);
        if (canAdd) {
          const take = Math.min(st.outputCount, carried ? 3 - carried.count : 3);
          st.outputCount -= take;
          W.player.interactCooldown = 0.45;
          playSfx('click', muted);
          if (carried) {
            carried.count += take;
          } else {
            W.player.carried = { ...out, count: take, maxStack: 3 };
          }
          W.player.emote = { text: '✨', timer: 1.0 };
        }
      }
    },
    [muted, producedTotal, awardCareerXp, awardSkillXp, recordVocab, showToast]
  );

  const handlePickQCOption = (opt: { hanzi: string; correct: boolean }) => {
    const W = worldRef.current;
    const aoi = W.stations.find((s) => s.id === 'aoi');
    if (!aoi) return;
    if (opt.correct) {
      aoi.alarm = null;
      aoi.outputCount += 1;
      setQcInspecting(false);
      setActiveAlarm(null);
      spawnParticles(W, aoi.x, aoi.y - 20, 18, ['#22c55e', '#fbbf24'], 110, 'rect');
      playSfx('coin', muted);
      setMoney((m) => m + 25);
      awardCareerXp(24);
      awardSkillXp('reading', 18);
      awardSkillXp('listening', 14);
      recordVocab(['xuhan', 'buliangpin', 'fangong'], true);
      showToast('🔍 Bắt chuẩn lỗi 虚焊 (Hàn giả) & Rework OK! +25¥', 'ok');
    } else {
      playSfx('error', muted);
      setNgTotal((n) => n + 1);
      showToast('❌ Sai phân loại QC rồi! Đọc kỹ báo động nhé.', 'err');
    }
  };

  const handleBuyUpgrade = (id: string) => {
    const up = upgrades.find((u) => u.id === id);
    if (!up || up.purchased || money < up.cost || currentRank.level < up.minRank) return;

    playSfx('levelup', muted);
    setMoney((m) => m - up.cost);
    setUpgrades((prev) => prev.map((u) => (u.id === id ? { ...u, purchased: true } : u)));
    spawnParticles(worldRef.current, worldRef.current.player.x, worldRef.current.player.y - 20, 22, ['#7c3aed', '#38bdf8', '#fbbf24'], 130, 'rect');

    const newW = makeWorker(id);
    if (newW) worldRef.current.workers.push(newW);
    showToast(`⚙️ Đã kích hoạt: ${up.nameVi} (${up.nameZh})!`, 'ok');
  };

  const handleSignContract = (ct: OEMContract) => {
    setActiveContract({ contract: ct, producedOk: 0, producedNg: 0, timeLeft: ct.timeLimitSec });
    setShowContracts(false);
    playSfx('levelup', muted);
    if (!muted) speakChinese(`签合同成功！${ct.productZh}！`, 0.9);
    recordVocab(['qianhetong', 'jiaoqi', 'danjia'], true);
    awardSkillXp('reading', 20);
    showToast(`✍️ Đã ký hợp đồng ${ct.productVi} (${ct.targetQty} mạch)!`, 'ok');
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMoney(60);
    setCareerXp(0);
    setProducedTotal(0);
    setOkTotal(5);
    setNgTotal(0);
    setStreak(0);
    setSkills(INITIAL_SKILLS);
    setMasteryMap({});
    setUpgrades(INITIAL_STAGE_UPGRADES);
    setActiveContract(null);
    worldRef.current.stations = INITIAL_STATIONS.map((s) => ({ ...s }));
    worldRef.current.autoBeltSMT = false;
    worldRef.current.autoBeltFATP = false;
    worldRef.current.workers = [];
    worldRef.current.cashBundles = [];
    worldRef.current.player.carried = null;
    showToast('🔄 Đã làm mới xưởng từ đầu!', 'info');
  };

  const startCareerMode = () => {
    try {
      const ori = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      ori?.lock?.('landscape')?.catch(() => {});
    } catch {
      // ignore
    }
    playSfx('ding', false);
    setGameMode('career');
    worldRef.current.mode = 'career';
    // Boss's factory already has all 7 machines ready!
    worldRef.current.stations = INITIAL_STATIONS.map((s) => ({ ...s, unlocked: true }));
    worldRef.current.autoBeltSMT = false;
    worldRef.current.autoBeltFATP = false;
    worldRef.current.workers = [];
    worldRef.current.cashBundles = [];
    worldRef.current.player.carried = null;
    setMoney(40);
    setGuideText('Đang làm thuê trong xưởng Sếp Vương! Chạy chuyền, bắt lỗi QC & báo cáo Sếp để lên chức!');
    setPhase('interview');
  };

  const startFounderMode = () => {
    try {
      const ori = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      ori?.lock?.('landscape')?.catch(() => {});
    } catch {
      // ignore
    }
    playSfx('levelup', false);
    setGameMode('founder');
    worldRef.current.mode = 'founder';
    // Empty startup factory! Buy every machine 1-by-1 starting with Printer (45¥)!
    worldRef.current.stations = INITIAL_STATIONS.map((s) => ({ ...s, unlocked: false }));
    worldRef.current.autoBeltSMT = false;
    worldRef.current.autoBeltFATP = false;
    worldRef.current.workers = [];
    worldRef.current.cashBundles = [];
    worldRef.current.player.carried = null;
    setMoney(130);
    setActiveContract({
      contract: OEM_CONTRACTS[0],
      producedOk: 0,
      producedNg: 0,
      timeLeft: OEM_CONTRACTS[0].timeLimitSec,
    });
    setGuideText('Khởi nghiệp với 130¥ vốn! Đứng lên ô xanh mua Máy In Thiếc (45¥) & Gắn Chip (65¥) đầu tiên!');
    setPhase('playing');
  };

  if (phase === 'title') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#d2e4ec] via-[#e7f0f3] to-[#f2ebe0] text-slate-800 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl rounded-3xl border-4 border-white bg-[#fafdfe]/95 p-7 sm:p-8 shadow-2xl animate-pop">
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
            <div className="flex items-center -space-x-3">
              <div className="w-22 h-22 rounded-3xl bg-sky-100 border-3 border-sky-400 overflow-hidden flex items-start justify-center pt-1 shadow-md">
                <img src="/sprites/factory/player.png" alt="Player" className="w-[82%] h-auto" />
              </div>
              <div className="w-22 h-22 rounded-3xl bg-amber-100 border-3 border-amber-400 overflow-hidden flex items-start justify-center pt-1 shadow-md">
                <img src="/sprites/factory/director.png" alt="Director" className="w-[82%] h-auto" />
              </div>
              <div className="w-22 h-22 rounded-3xl bg-emerald-100 border-3 border-emerald-400 overflow-hidden flex items-start justify-center pt-1 shadow-md">
                <img src="/sprites/factory/client_vip.png" alt="VIP Client" className="w-[82%] h-auto" />
              </div>
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-800 text-xs font-extrabold mb-1.5">
                🏭 6 Khu Vực Thực Tế • 120 Asset Độc Quyền • Học Tiếng Trung
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                CÔNG XƯỞNG ĐIỆN TỬ 4.0
              </h1>
              <div className="font-hanzi text-lg font-black text-sky-700">
                电子厂大亨 • Chọn Chế Độ Chơi Của Bạn!
              </div>
            </div>
          </div>

          {/* 2 DISTINCT MODES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
            <button
              type="button"
              onClick={startCareerMode}
              className="group p-4 rounded-2xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-left transition cursor-pointer shadow"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-black">
                  MODE 1 • 打工晋升
                </span>
                <Play className="w-4 h-4 text-sky-600 fill-sky-600" />
              </div>
              <div className="text-base font-black text-slate-900">👷 Đi Làm Thuê (Leo Chức)</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Phỏng vấn vào xưởng Sếp Vương (đã đủ máy sẵn). Chạy chuyền, bắt lỗi AOI, báo cáo Sếp để leo chức{' '}
                <strong>OP → QC → SMT → TE → Chủ Quản</strong>!
              </p>
            </button>

            <button
              type="button"
              onClick={startFounderMode}
              className="group p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-left transition cursor-pointer shadow"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black">
                  MODE 2 • 创业开厂
                </span>
                <Play className="w-4 h-4 text-amber-600 fill-amber-600" />
              </div>
              <div className="text-base font-black text-slate-900">🏢 Khởi Nghiệp Mở Xưởng</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Bắt đầu từ <strong>xưởng trống trơn + 130¥ vốn</strong>! Tự mua từng máy một (In thiếc → Gắn chip → Lò hàn → AOI → TE), thuê 4 nhân sự AI & ký hợp đồng OEM!
              </p>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="rounded-xl bg-white border border-slate-200 p-2 flex flex-col items-center">
              <img src="/sprites/factory/ui_icon_listening.png" alt="Nghe" className="w-8 h-8 object-contain mb-0.5" />
              <div className="text-[11px] font-bold">Nghe công đoạn</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2 flex flex-col items-center">
              <img src="/sprites/factory/ui_icon_speaking.png" alt="Nói" className="w-8 h-8 object-contain mb-0.5" />
              <div className="text-[11px] font-bold">Báo cáo Sếp</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2 flex flex-col items-center">
              <img src="/sprites/factory/ui_icon_reading.png" alt="Đọc" className="w-8 h-8 object-contain mb-0.5" />
              <div className="text-[11px] font-bold">AOI & Hợp đồng</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2 flex flex-col items-center">
              <img src="/sprites/factory/ui_icon_writing.png" alt="Viết" className="w-8 h-8 object-contain mb-0.5" />
              <div className="text-[11px] font-bold">Viết & Pinyin</div>
            </div>
          </div>

          <PwaInstallButton variant="banner" />
        </div>
      </div>
    );
  }

  const alarmDef = activeAlarm ? ALARMS[activeAlarm.alarmId] : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#c7d8e2] select-none">
      <LandscapeGuard />
      {phase === 'interview' && (
        <InterviewModal
          onPass={() => {
            playSfx('levelup', muted);
            awardCareerXp(25);
            awardSkillXp('listening', 15);
            awardSkillXp('reading', 15);
            setPhase('playing');
            setActiveContract({
              contract: OEM_CONTRACTS[0],
              producedOk: 0,
              producedNg: 0,
              timeLeft: OEM_CONTRACTS[0].timeLimitSec,
            });
            showToast('🎉 Đậu phỏng vấn! Ra Kho ôm x3 🟩 PCB空板 chạy dây chuyền SMT nào!', 'ok');
          }}
          onSkip={() => {
            setPhase('playing');
            setActiveContract({
              contract: OEM_CONTRACTS[0],
              producedOk: 0,
              producedNg: 0,
              timeLeft: OEM_CONTRACTS[0].timeLimitSec,
            });
          }}
        />
      )}

      <FactoryCanvas
        worldRef={worldRef}
        paused={anyModalOpen}
        onZoneTrigger={handleZoneTrigger}
        onStationInteract={handleStationInteract}
        onStationFinished={handleStationFinished}
        onAutoShipBoard={(kind) => completeShipBoards(kind, 1)}
        onCollectCash={(amt) => {
          playSfx('coin', muted);
          setMoney((m) => m + amt);
        }}
      />

      {/* TOP-LEFT HUD */}
      <div className="fixed top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
        <div className="flex items-center gap-2 flex-wrap pointer-events-auto">
          <button
            type="button"
            onClick={() => setShowNotebook(true)}
            style={{ backgroundColor: currentRank.badgeColor }}
            className="px-3 py-1.5 rounded-2xl border-b-3 border-black/25 text-white shadow-md text-xs font-black flex items-center gap-2 cursor-pointer"
          >
            <img
              src={`/sprites/factory/ui_badge_${
                currentRank.level === 1
                  ? 'op'
                  : currentRank.level === 2
                  ? 'qc'
                  : currentRank.level === 3
                  ? 'smt'
                  : currentRank.level === 4
                  ? 'te'
                  : currentRank.level === 5
                  ? 'leader'
                  : 'boss'
              }.png`}
              alt={currentRank.code}
              className="w-7 h-7 object-contain drop-shadow"
            />
            <div className="flex flex-col items-start">
              <div>
                R{currentRank.level}: {currentRank.code} ({currentRank.titleZh})
              </div>
              <div className="w-full h-1.5 bg-black/25 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-amber-300 transition-all" style={{ width: `${rankProgressPct}%` }} />
              </div>
            </div>
          </button>

          <div className="px-3 py-1.5 rounded-2xl bg-slate-900/90 text-white border-b-3 border-black/40 shadow-md text-xs font-black inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-300" />
            Ngày {day}/30 • Ch.{getChapterForDay(day).chapter} • KPI {boardsToday}/{getDailyKpiTarget(day)}
          </div>
          <button
            type="button"
            onClick={() => {
              if (containerFill >= 6) setShowContainerModal(true);
              else showToast(`🚚 Container ${containerFill}/6 kiện — Xuất đủ 6 mạch rồi ra Khu 6 xuất cảng nhận thưởng lớn!`, 'info');
            }}
            className={`px-2.5 py-1.5 rounded-2xl border-b-3 shadow-md text-xs font-black inline-flex items-center gap-1 cursor-pointer ${
              containerFill >= 6
                ? 'bg-teal-500 border-teal-800 text-white animate-bounce'
                : 'bg-white/95 border-teal-300 text-teal-800'
            }`}
          >
            🚚 {containerFill}/6
          </button>
          <div className="px-3 py-1.5 rounded-2xl bg-white/95 border-2 border-emerald-400 border-b-4 shadow-md text-sm font-mono-num font-black text-emerald-700 inline-flex items-center gap-1.5">
            <img src="/sprites/factory/ext_cash_stack.png" alt="CNY" className="w-5 h-5 object-contain" />
            {money}¥
          </div>

          {streak >= 2 && (
            <div className="px-2.5 py-1.5 rounded-2xl bg-gradient-to-b from-orange-400 to-orange-600 border-b-3 border-orange-800 text-white shadow text-xs font-black inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-yellow-200 text-yellow-200" /> x{streak}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap pointer-events-auto">
          <button
            type="button"
            onClick={() => setShowNotebook(true)}
            className="px-2.5 py-1 rounded-xl bg-white/90 border border-slate-300 shadow-sm text-[11px] font-bold text-slate-700 inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="text-sky-700 inline-flex items-center gap-1">
              <img src="/sprites/factory/ui_icon_listening.png" alt="L" className="w-4 h-4 object-contain" />
              L{skills.listening.level}
            </span>
            <span className="text-emerald-700 inline-flex items-center gap-1">
              <img src="/sprites/factory/ui_icon_speaking.png" alt="S" className="w-4 h-4 object-contain" />
              L{skills.speaking.level}
            </span>
            <span className="text-amber-700 inline-flex items-center gap-1">
              <img src="/sprites/factory/ui_icon_reading.png" alt="R" className="w-4 h-4 object-contain" />
              L{skills.reading.level}
            </span>
            <span className="text-indigo-700 inline-flex items-center gap-1">
              <img src="/sprites/factory/ui_icon_writing.png" alt="W" className="w-4 h-4 object-contain" />
              L{skills.writing.level}
            </span>
          </button>
          {activeContract && (
            <button
              type="button"
              onClick={() => setShowContracts(true)}
              className="px-2.5 py-1 rounded-xl bg-amber-50/95 border border-amber-400 shadow-sm text-[11px] font-extrabold text-amber-900 cursor-pointer"
            >
              📄 {activeContract.contract.productZh}: {activeContract.producedOk}/
              {activeContract.contract.targetQty} • ⏱️ {activeContract.timeLeft}s
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowFactorySwitcher(true)}
            className="px-2.5 py-1 rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-sm text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5" /> Nhà Máy {factoryTier}/3
          </button>
          <button
            type="button"
            onClick={() => setShowAcademy(true)}
            className="px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5" /> Học Viện
          </button>
          <button
            type="button"
            onClick={() => setShowStaffMgmt(true)}
            className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
          >
            👥 Đội Ngũ ({teamMood}%)
          </button>
          {rushTimeLeft > 0 && (
            <div className="px-2.5 py-1 rounded-xl bg-amber-500 text-white shadow text-[11px] font-black animate-pulse">
              ⚡ ĐƠN GẤP x3 • {rushTimeLeft}s
            </div>
          )}
          {pendingEvent && (
            <button
              type="button"
              onClick={() => {
                const ev = pendingEvent;
                setPendingEvent(null);
                if (ev.kind === 'negotiation') {
                  setActiveNegotiation(
                    NEGOTIATION_SCENARIOS[Math.floor(Math.random() * NEGOTIATION_SCENARIOS.length)]
                  );
                } else if (ev.kind === 'xray') {
                  setActiveXRay(XRAY_CASES[Math.floor(Math.random() * XRAY_CASES.length)]);
                } else if (ev.kind === 'hr') {
                  setActiveHrEvent(HR_EVENTS[Math.floor(Math.random() * HR_EVENTS.length)]);
                } else if (ev.kind === 'rush') {
                  playSfx('levelup', muted);
                  setRushTimeLeft(45);
                  showToast('⚡ KÍCH HOẠT ĐƠN GẤP x3 DOANH THU TRONG 45 GIÂY!', 'ok');
                }
              }}
              className="px-3 py-1 rounded-xl bg-rose-500 hover:bg-rose-600 border-b-2 border-rose-800 text-white shadow-lg text-[11px] font-black animate-bounce cursor-pointer"
            >
              {pendingEvent.label}
            </button>
          )}
        </div>
      </div>

      {/* TOP-RIGHT TACTILE 3D GAME BUTTONS */}
      <div className="fixed top-3 right-3 z-20 flex items-center gap-1.5 flex-wrap justify-end">
        <PwaInstallButton variant="compact" />
        {pendingWeChat && (
          <button
            type="button"
            onClick={() => setShowWeChat(true)}
            className="px-3 py-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 text-white font-black text-xs shadow-lg inline-flex items-center gap-1.5 animate-bounce cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" /> WeChat!
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowQuickDrill(true)}
          className="px-3 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 border-2 border-amber-500 border-b-4 active:border-b-2 active:translate-y-0.5 text-slate-900 text-xs font-black shadow inline-flex items-center gap-1.5 cursor-pointer"
          title="Học nhanh 1 phút ở mọi nơi (SRS)"
        >
          <Zap className="w-4 h-4 fill-slate-900" />
          <span className="hidden sm:inline">Ôn Nhanh</span>
        </button>
        <button
          type="button"
          onClick={() => setShowSpeakingReport(true)}
          className="px-3 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-emerald-800 text-xs font-black shadow inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Mic className="w-4 h-4" />
          <span className="hidden sm:inline">Báo Cáo Sếp</span>
        </button>
        <button
          type="button"
          onClick={() => setShowContracts(true)}
          className="px-3 py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-amber-900 text-xs font-black shadow inline-flex items-center gap-1.5 cursor-pointer"
        >
          <FileSignature className="w-4 h-4" />
          <span className="hidden sm:inline">Hợp Đồng</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setUpgradesInitialTab('staff');
            setShowUpgrades(true);
          }}
          className="px-3 py-2 rounded-2xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-sky-900 text-xs font-black shadow inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Users className="w-4 h-4" />
          <span className="hidden sm:inline">Tuyển Người</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setUpgradesInitialTab('all');
            setShowUpgrades(true);
          }}
          className="px-3 py-2 rounded-2xl bg-violet-50 hover:bg-violet-100 border-2 border-violet-400 border-b-4 active:border-b-2 active:translate-y-0.5 text-violet-900 text-xs font-black shadow inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Wrench className="w-4 h-4" />
          <span className="hidden sm:inline">Nâng Cấp</span>
        </button>
        <button
          type="button"
          onClick={() => setWritingModal({ open: true })}
          className="p-2 rounded-2xl bg-white border-2 border-indigo-300 border-b-4 text-indigo-700 shadow cursor-pointer"
          title="Viết nét chữ Hán"
        >
          <PenTool className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setShowNotebook(true)}
          className="p-2 rounded-2xl bg-white border-2 border-sky-300 border-b-4 text-sky-800 shadow cursor-pointer"
          title="Sổ Tay Công Xưởng"
        >
          <BookOpen className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setPhase('title')}
          className="p-2 rounded-2xl bg-white border-2 border-slate-300 border-b-4 text-slate-700 shadow cursor-pointer"
          title="Đổi chế độ chơi (Làm thuê / Khởi nghiệp)"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="p-2 rounded-2xl bg-white border-2 border-slate-300 border-b-4 text-slate-700 shadow cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-2xl border-2 text-xs font-extrabold shadow-xl animate-pop ${
            toast.tone === 'err'
              ? 'bg-rose-50 border-rose-500 text-rose-800'
              : toast.tone === 'ok'
              ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
              : 'bg-white border-sky-500 text-slate-800'
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* BOTTOM-LEFT HELD STACK WIDGET */}
      <div className="fixed bottom-4 left-4 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 border-2 border-sky-400 border-b-4 shadow-lg">
        <div className="relative w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-2xl">
          {heldItemUi ? heldItemUi.icon : '🙌'}
          {heldItemUi && heldItemUi.count > 1 && (
            <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-mono-num font-black">
              x{heldItemUi.count}
            </span>
          )}
        </div>
        <div className="leading-tight">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Trên tay {heldItemUi ? `(${heldItemUi.count}/${heldItemUi.maxStack})` : ''}
          </div>
          {heldItemUi ? (
            <div className="text-xs font-black text-slate-800">
              <span className="font-hanzi text-sky-700 mr-1">{heldItemUi.hanzi}</span>
              ({heldItemUi.nameVi})
            </div>
          ) : (
            <div className="text-xs font-semibold text-slate-400">Tay trống</div>
          )}
        </div>
      </div>

      {/* BOTTOM-CENTER STEP GUIDE */}
      {!activeAlarm && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none max-w-[58vw]">
          <div className="px-4 py-2 rounded-2xl bg-slate-900/90 border-b-3 border-slate-950 text-white text-xs font-bold shadow-xl truncate">
            🎯 {guideText}
          </div>
        </div>
      )}

      {/* BOTTOM ALARM & QC BAR */}
      {activeAlarm && alarmDef && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94vw] max-w-2xl rounded-2xl bg-white/95 border-2 border-rose-400 border-b-4 px-4 py-3 shadow-2xl space-y-2.5 animate-pop">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-rose-100 border border-rose-300 flex items-center justify-center text-2xl shrink-0">
              {alarmDef.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-hanzi text-base font-black text-rose-700 truncate">
                🚨 {alarmDef.hanzi}
              </div>
              <div className="text-xs font-semibold text-amber-700 truncate">{alarmDef.pinyin}</div>
              {activeAlarm.showVi && (
                <div className="text-xs font-bold text-emerald-700 mt-0.5">{alarmDef.vi}</div>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => speakChinese(alarmDef.hanzi, 0.85)}
                className="p-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-700 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  speakChinese(alarmDef.hanzi, 0.65);
                  setActiveAlarm((a) => (a ? { ...a, showVi: true } : null));
                }}
                className="px-2.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Turtle className="w-3.5 h-3.5" /> 慢一点
              </button>
            </div>
          </div>

          {qcInspecting && alarmDef.qcOptions && (
            <div className="pt-2 border-t border-rose-200 space-y-1.5">
              <div className="text-xs font-black text-slate-700">
                🔍 Chọn đúng phân loại lỗi QC để Rework bản mạch:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {alarmDef.qcOptions.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePickQCOption(opt)}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-sky-50 border-2 border-slate-200 hover:border-sky-400 text-left text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <div className="font-hanzi text-slate-900">{opt.hanzi}</div>
                    <div className="text-[10px] text-amber-700 font-normal">{opt.pinyin}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODALS */}
      {showMorningBriefing && (
        <MorningBriefingModal
          day={day}
          briefing={MORNING_BRIEFINGS[(day - 1) % MORNING_BRIEFINGS.length]}
          onComplete={(rew, vocabIds) => {
            playSfx('coin', muted);
            setMoney((m) => m + rew);
            awardCareerXp(25);
            awardSkillXp('listening', 18);
            awardSkillXp('speaking', 18);
            recordVocab(vocabIds, true);
            setPracticedToday((p) => [...p, ...vocabIds]);
            setShowMorningBriefing(false);
            showToast(`🌅 Họp đầu ca xuất sắc! +${rew}¥ & +XP Giao Tiếp`, 'ok');
          }}
          onSkip={() => setShowMorningBriefing(false)}
        />
      )}

      {showEndOfDay && (
        <EndOfDayModal
          day={day}
          dailyStreak={dailyStreak}
          boardsToday={boardsToday}
          moneyEarnedToday={moneyToday}
          yieldPct={yieldPct}
          practicedIds={practicedToday}
          onNextDay={() => {
            const attendanceBonus = 30 + day * 5;
            setMoney((m) => m + attendanceBonus);
            setDay((d) => d + 1);
            setBoardsToday(0);
            setMoneyToday(0);
            setPracticedToday([]);
            setAteLunchToday(false);
            setShowEndOfDay(false);
            setShowMorningBriefing(true);
            playSfx('levelup', muted);
          }}
        />
      )}

      {showCanteenModal && (
        <CanteenOrderModal
          day={day}
          alreadyAteToday={ateLunchToday}
          onComplete={() => {
            playSfx('levelup', muted);
            if (!ateLunchToday) {
              setAteLunchToday(true);
              setMoney((m) => m + 25);
              showToast('🍱 Ăn cơm Căng-tin xong! +25% Tốc Độ Xưởng cả ngày & +25¥!', 'ok');
            } else {
              showToast('🍱 Luyện giao tiếp Căng-tin thành công! +10 XP Nghe & Nói!', 'ok');
            }
            awardSkillXp('listening', 12);
            awardSkillXp('speaking', 12);
            recordVocab(['shitang', 'xinku'], true);
            setShowCanteenModal(false);
          }}
          onClose={() => setShowCanteenModal(false)}
        />
      )}

      {showContainerModal && (
        <ContainerExportModal
          exportCount={containersExported}
          rewardMoney={Math.round(
            (180 + day * 20) * (upgrades.some((u) => u.id === 'staff_oqc' && u.purchased) ? 1.5 : 1)
          )}
          onComplete={() => {
            const reward = Math.round(
              (180 + day * 20) * (upgrades.some((u) => u.id === 'staff_oqc' && u.purchased) ? 1.5 : 1)
            );
            playSfx('levelup', muted);
            setMoney((m) => m + reward);
            setMoneyToday((m) => m + reward);
            setContainerFill(0);
            setContainersExported((c) => c + 1);
            awardCareerXp(55);
            awardSkillXp('listening', 18);
            awardSkillXp('reading', 18);
            recordVocab(['chuhuo', 'baozhuang', 'jiaoqi'], true);
            worldRef.current.screenShake = 6;
            spawnParticles(worldRef.current, 1396, 610, 30, ['#14b8a6', '#fbbf24', '#22c55e'], 140, 'rect');
            setShowContainerModal(false);
            showToast(`🚢 Xuất Container #${containersExported + 1} thành công! Thưởng +${reward}¥!`, 'ok');
          }}
          onClose={() => setShowContainerModal(false)}
        />
      )}

      {showFactorySwitcher && (
        <FactorySwitcherModal
          currentTier={factoryTier}
          unlockedTiers={unlockedFactories}
          money={money}
          rankLevel={currentRank.level}
          onUnlockAndSwitch={(branch: FactoryBranch) => {
            if (money < branch.unlockCost) return;
            playSfx('levelup', muted);
            setMoney((m) => m - branch.unlockCost);
            setUnlockedFactories((prev) => Array.from(new Set([...prev, branch.tier])));
            setFactoryTier(branch.tier);
            awardCareerXp(90);
            worldRef.current.screenShake = 8;
            setShowFactorySwitcher(false);
            showToast(`🏭 Chúc mừng khai trương ${branch.nameVi}! Doanh thu x${branch.revMult}!`, 'ok');
          }}
          onSwitch={(tier) => {
            playSfx('ding', muted);
            setFactoryTier(tier);
            setShowFactorySwitcher(false);
            showToast(`🏭 Đã chuyển sang Nhà Máy ${tier}!`, 'info');
          }}
          onClose={() => setShowFactorySwitcher(false)}
        />
      )}

      {showStaffMgmt && (
        <StaffManagementModal
          upgrades={upgrades}
          staffLevels={staffLevels}
          teamMood={teamMood}
          money={money}
          onTrainStaff={(upgradeId, cost) => {
            if (money < cost) return;
            playSfx('levelup', muted);
            setMoney((m) => m - cost);
            setStaffLevels((prev) => ({ ...prev, [upgradeId]: (prev[upgradeId] || 1) + 1 }));
            awardCareerXp(25);
            showToast('⭐ Đào tạo nhân sự thành công! Hiệu suất toàn xưởng tăng rõ rệt!', 'ok');
          }}
          onBoostMood={() => {
            if (money < 40) return;
            playSfx('coin', muted);
            setMoney((m) => m - 40);
            setTeamMood((m) => Math.min(100, m + 20));
            showToast('🧋 Đã mời cả xưởng uống trà sữa! Tinh thần +20%!', 'ok');
          }}
          onOpenHire={() => {
            setUpgradesInitialTab('staff');
            setShowUpgrades(true);
          }}
          onClose={() => setShowStaffMgmt(false)}
        />
      )}

      {showAcademy && (
        <ChineseAcademyModal
          onEarnReward={(rew, xp) => {
            playSfx('coin', muted);
            setMoney((m) => m + rew);
            awardCareerXp(xp);
            awardSkillXp('reading', 16);
            awardSkillXp('writing', 14);
          }}
          onClose={() => setShowAcademy(false)}
        />
      )}

      {activeNegotiation && (
        <NegotiationBattleModal
          scenario={activeNegotiation}
          onFinish={(score, reward) => {
            playSfx('levelup', muted);
            setMoney((m) => m + reward);
            setMoneyToday((m) => m + reward);
            awardCareerXp(50 + score * 8);
            awardSkillXp('speaking', 24);
            awardSkillXp('listening', 24);
            setActiveNegotiation(null);
            showToast(`🤝 Đàm phán VIP đạt ${score}/6 điểm! Thưởng +${reward}¥!`, 'ok');
          }}
          onClose={() => setActiveNegotiation(null)}
        />
      )}

      {activeXRay && (
        <XRayInspectionModal
          xrayCase={activeXRay}
          onSuccess={(reward) => {
            playSfx('levelup', muted);
            setMoney((m) => m + reward);
            setMoneyToday((m) => m + reward);
            awardCareerXp(40);
            awardSkillXp('reading', 22);
            setActiveXRay(null);
            showToast(`☢️ Bắt lỗi X-Ray BGA chính xác! Thưởng +${reward}¥!`, 'ok');
          }}
          onClose={() => setActiveXRay(null)}
        />
      )}

      {activeHrEvent && (
        <HrEventModal
          event={activeHrEvent}
          onResolve={(moneyDelta, moodDelta, resultVi) => {
            playSfx('ding', muted);
            if (moneyDelta !== 0) setMoney((m) => Math.max(0, m + moneyDelta));
            setTeamMood((m) => Math.max(10, Math.min(100, m + moodDelta)));
            awardCareerXp(30);
            awardSkillXp('listening', 16);
            awardSkillXp('speaking', 16);
            setActiveHrEvent(null);
            showToast(`💬 ${resultVi}`, moodDelta >= 0 ? 'ok' : 'err');
          }}
          onClose={() => setActiveHrEvent(null)}
        />
      )}

      {showQuickDrill && (
        <QuickStudyDrillModal
          masteryMap={masteryMap}
          onFinish={(correctCount, ids) => {
            playSfx('coin', muted);
            setMoney((m) => m + correctCount * 10);
            awardCareerXp(correctCount * 6);
            awardSkillXp('listening', correctCount * 8);
            awardSkillXp('reading', correctCount * 8);
            recordVocab(ids, correctCount >= 3);
            setPracticedToday((p) => [...p, ...ids]);
          }}
          onClose={() => setShowQuickDrill(false)}
        />
      )}

      {promotedRank && (
        <PromotionModal rank={promotedRank} onClose={() => setPromotedRank(null)} />
      )}

      {showSpeakingReport && (
        <SpeakingReportModal
          onSuccess={(bonus) => {
            playSfx('coin', muted);
            setMoney((m) => m + bonus);
            awardSkillXp('speaking', 24);
            awardCareerXp(18);
            setShowSpeakingReport(false);
            showToast(`🗣️ Báo cáo Sếp xuất sắc! +${bonus}¥ & +24 XP Nói`, 'ok');
          }}
          onClose={() => setShowSpeakingReport(false)}
        />
      )}

      {showUpgrades && (
        <StageUpgradesModal
          money={money}
          rankLevel={currentRank.level}
          upgrades={upgrades}
          initialTab={upgradesInitialTab}
          onBuy={handleBuyUpgrade}
          onClose={() => setShowUpgrades(false)}
        />
      )}

      {showContracts && (
        <ContractModal
          rankLevel={currentRank.level}
          activeContract={activeContract}
          onSign={handleSignContract}
          onClose={() => setShowContracts(false)}
        />
      )}

      {showNotebook && (
        <FactoryNotebookModal
          skills={skills}
          careerXp={careerXp}
          currentRankLevel={currentRank.level}
          masteryMap={masteryMap}
          onPracticeChar={(ch) => setWritingModal({ open: true, char: ch })}
          onClose={() => setShowNotebook(false)}
        />
      )}

      {showWeChat && pendingWeChat && (
        <FactoryWeChatModal
          task={pendingWeChat}
          onComplete={(rew) => {
            playSfx('coin', muted);
            setMoney((m) => m + rew);
            awardCareerXp(20);
            awardSkillXp('reading', 18);
            awardSkillXp('writing', 22);
            setShowWeChat(false);
            setPendingWeChat(null);
            showToast(`💬 Trả lời WeChat chuẩn! +${rew}¥ & +XP Đọc/Gõ`, 'ok');
          }}
          onClose={() => setShowWeChat(false)}
        />
      )}

      {writingModal.open && (
        <FactoryHanziModal
          initialChar={writingModal.char}
          onSuccess={(ch) => {
            playSfx('levelup', muted);
            setMoney((m) => m + 15);
            awardSkillXp('writing', 25);
            setWritingModal({ open: false });
            showToast(`✍️ Viết chuẩn chữ "${ch}"! +15¥ & +25 XP Viết`, 'ok');
          }}
          onClose={() => setWritingModal({ open: false })}
        />
      )}
    </div>
  );
}
