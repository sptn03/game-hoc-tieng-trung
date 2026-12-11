export type SkillType = 'listening' | 'speaking' | 'reading' | 'writing';

export interface SkillProgress {
  xp: number;
  level: number; // 1 = HSK 1, 2 = HSK 2, 3 = HSK 3, 4 = HSK 4+
  completed: number;
  correct: number;
}

export type SkillsState = Record<SkillType, SkillProgress>;

export type FactoryVocabCategory = 'basic' | 'qc' | 'smt' | 'te_pe' | 'mgmt' | 'contract';

export interface FactoryVocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  category: FactoryVocabCategory;
  hskLevel: 1 | 2 | 3 | 4;
  icon: string;
  writableChar?: string;
}

export interface VocabMastery {
  mastery: number; // 0..100
  seen: number;
  correct: number;
}

export interface CareerRank {
  level: number; // 1..6
  code: string;
  titleVi: string;
  titleZh: string;
  pinyin: string;
  minCareerXp: number;
  badgeColor: string;
  unlockDescVi: string;
}

export type SupplyItemId = 'pcb_blank' | 'feeder_reel' | 'solder_paste' | 'smt_tool' | 'te_probe';

export interface SupplyItemDef {
  id: SupplyItemId;
  vocabId: string;
  hanzi: string;
  pinyin: string;
  nameVi: string;
  icon: string;
}

export type MachineStageId = 'loader' | 'smt' | 'aoi_qc' | 'te_test';

export type AlarmTypeId =
  | 'need_pcb'
  | 'need_feeder'
  | 'need_solder'
  | 'board_jam'
  | 'qc_defect'
  | 'te_fixture_fail';

export interface AlarmDef {
  id: AlarmTypeId;
  stage: MachineStageId;
  requiredSupply: SupplyItemId | null; // null if requires interactive QC/TE decision
  vocabIds: string[];
  hanzi: string;
  pinyin: string;
  vi: string;
  icon: string;
  rewardMoney: number;
  careerXp: number;
  qcOptions?: { hanzi: string; pinyin: string; vi: string; correct: boolean }[];
}

export interface StageUpgrade {
  id: string;
  stage: 'loader' | 'smt' | 'qc' | 'te' | 'staff';
  stageLabelVi: string;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  descVi: string;
  effectVi: string;
  cost: number;
  minRank: number;
  icon: string;
  purchased: boolean;
}

export interface OEMContract {
  id: string;
  clientName: string;
  productZh: string;
  productPinyin: string;
  productVi: string;
  targetQty: number;
  unitPrice: number;
  bonusMoney: number;
  minYield: number; // e.g. 90
  timeLimitSec: number;
  minRank: number;
  clauseZh: string;
  clausePinyin: string;
  clauseVi: string;
}

export interface ActiveContract {
  contract: OEMContract;
  producedOk: number;
  producedNg: number;
  timeLeft: number;
}

export interface InterviewQuestion {
  id: string;
  interviewerHanzi: string;
  interviewerPinyin: string;
  interviewerVi: string;
  options: {
    hanzi: string;
    pinyin: string;
    vi: string;
    correct: boolean;
  }[];
}

export interface FactoryWeChatTask {
  id: string;
  senderName: string;
  senderRole: string;
  avatarKey: 'fac_boss' | 'fac_worker';
  incomingHanzi: string;
  incomingPinyin: string;
  incomingVi: string;
  promptVi: string;
  targetPinyin: string;
  targetHanzi: string;
  candidates: { pinyin: string; hanzi: string; vi: string }[];
  rewardMoney: number;
}

export interface DelegationTask {
  id: string;
  workerName: string;
  workerZh: string;
  issueHanzi: string;
  issuePinyin: string;
  issueVi: string;
  options: {
    hanzi: string;
    pinyin: string;
    vi: string;
    correct: boolean;
  }[];
}
