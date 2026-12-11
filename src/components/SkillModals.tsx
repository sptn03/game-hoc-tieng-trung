import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  Mic,
  MicOff,
  Volume2,
  X,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  PenTool,
  Eye,
} from 'lucide-react';
import { CUSTOMER_ARCHETYPES, VOCAB_LIST } from '../data/curriculum';
import { CounterOrder, WeChatTask } from '../types/game';
import { isSpeechRecognitionSupported, speakChinese, startChineseListening } from '../utils/speech';
import { CharacterAvatar } from './CharacterAvatar';

/* =========================================================
   1. SPEAKING MODAL (口语 — Web Speech API + Quiet Mode)
   ========================================================= */
interface SpeakingModalProps {
  order: CounterOrder;
  quietMode: boolean;
  onToggleQuietMode: () => void;
  onSuccess: (bonusTip: number) => void;
  onClose: () => void;
}

export const SpeakingModal: React.FC<SpeakingModalProps> = ({
  order,
  quietMode,
  onToggleQuietMode,
  onSuccess,
  onClose,
}) => {
  const prompt = order.speakingPrompt;
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [matched, setMatched] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRef.current?.();
    };
  }, []);

  if (!prompt) return null;

  const handleStartMic = () => {
    setErrorMsg('');
    setTranscript('');
    setListening(true);
    stopRef.current = startChineseListening(
      (text) => {
        setTranscript(text);
        const normalized = text.toLowerCase().replace(/\s+/g, '');
        const ok = prompt.acceptKeywords.some((kw) => normalized.includes(kw.toLowerCase()));
        if (ok) {
          setMatched(true);
          setTimeout(() => onSuccess(12), 700);
        } else {
          setErrorMsg(`Nghe được "${text}" — thử phát âm rõ hơn nhé!`);
        }
      },
      (err) => setErrorMsg(err),
      () => setListening(false)
    );
  };

  const micAvailable = isSpeechRecognitionSupported() && !quietMode;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/40 bg-[#141827] p-5 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
              <Mic className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">Kỹ Năng Nói (口语)</h3>
              <p className="text-xs text-slate-400">Chào/đáp lại khách để nhận +12¥ Tip & XP Nói!</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Phrase */}
        <div className="rounded-xl bg-[#0d101b] border border-slate-700/80 p-4 text-center mb-4">
          <div className="text-xs text-amber-300 font-semibold mb-1">{prompt.pinyin}</div>
          <div className="font-hanzi text-3xl font-black text-white mb-1">{prompt.hanzi}</div>
          <div className="text-xs text-slate-400 mb-3">{prompt.meaningVi}</div>
          <button
            type="button"
            onClick={() => speakChinese(prompt.hanzi, 0.8)}
            className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-sky-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Nghe mẫu phát âm
          </button>
        </div>

        {matched ? (
          <div className="py-4 text-center text-emerald-300 font-bold flex flex-col items-center gap-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            <span>Phát âm chuẩn quá! +12¥ Tip & +20 XP Nói 🎉</span>
          </div>
        ) : micAvailable ? (
          <div className="space-y-3">
            <button
              type="button"
              onClick={listening ? () => stopRef.current?.() : handleStartMic}
              className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                listening
                  ? 'bg-rose-500 hover:bg-rose-400 text-white animate-pulse'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}
            >
              <Mic className="w-5 h-5" />
              {listening ? 'Đang nghe giọng bạn... (Nói tiếng Trung đi!)' : 'Bấm để nói bằng Micro (zh-CN)'}
            </button>
            {transcript && (
              <p className="text-xs text-center text-cyan-300">
                Bạn vừa nói: <span className="font-hanzi font-bold">{transcript}</span>
              </p>
            )}
            {errorMsg && <p className="text-xs text-center text-amber-300">{errorMsg}</p>}
            <button
              type="button"
              onClick={onToggleQuietMode}
              className="w-full py-2 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MicOff className="w-3.5 h-3.5" /> Không tiện bật Mic? Chuyển sang Chế độ Im Lặng
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>🔇 Chế độ Im Lặng: Chọn câu đáp đúng</span>
              {isSpeechRecognitionSupported() && (
                <button
                  type="button"
                  onClick={onToggleQuietMode}
                  className="text-emerald-300 underline cursor-pointer"
                >
                  Bật lại Mic
                </button>
              )}
            </div>
            {prompt.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  speakChinese(opt.hanzi, 0.85);
                  if (opt.correct) {
                    setMatched(true);
                    setTimeout(() => onSuccess(8), 600);
                  } else {
                    setErrorMsg('Câu này chưa hợp ngữ cảnh! Thử chọn lại nhé.');
                  }
                }}
                className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400/50 text-left transition cursor-pointer"
              >
                <div className="font-hanzi text-base font-bold text-white">{opt.hanzi}</div>
                <div className="text-xs text-amber-300/90">{opt.pinyin}</div>
              </button>
            ))}
            {errorMsg && <p className="text-xs text-center text-rose-300 pt-1">{errorMsg}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   2. HANZI STROKE WRITER MODAL (写字 — hanzi-writer)
   ========================================================= */
interface HanziWriterModalProps {
  initialChar?: string;
  reasonVi?: string;
  onSuccess: (char: string) => void;
  onClose: () => void;
}

const WRITABLE_CHARS = VOCAB_LIST.filter((v) => v.writableChar);

export const HanziWriterModal: React.FC<HanziWriterModalProps> = ({
  initialChar,
  reasonVi,
  onSuccess,
  onClose,
}) => {
  const [selectedVocab, setSelectedVocab] = useState(
    () =>
      WRITABLE_CHARS.find((v) => v.writableChar === initialChar) ||
      WRITABLE_CHARS[Math.floor(Math.random() * WRITABLE_CHARS.length)]
  );
  const [completed, setCompleted] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  const charToWrite = selectedVocab.writableChar || '水';

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';
    setCompleted(false);
    setMistakes(0);

    const writer = HanziWriter.create(containerRef.current, charToWrite, {
      width: 220,
      height: 220,
      padding: 16,
      showOutline: true,
      strokeAnimationSpeed: 1.2,
      delayBetweenStrokes: 200,
      strokeColor: '#fbbf24',
      radicalColor: '#38bdf8',
      outlineColor: '#334155',
      drawingColor: '#34d399',
      drawingWidth: 16,
      highlightColor: '#f472b6',
    });

    writerRef.current = writer;

    writer.quiz({
      onMistake: () => {
        setMistakes((m) => m + 1);
      },
      onComplete: () => {
        setCompleted(true);
        speakChinese(selectedVocab.hanzi, 0.85);
        setTimeout(() => {
          onSuccess(charToWrite);
        }, 900);
      },
    });

    return () => {
      writerRef.current = null;
    };
  }, [charToWrite, selectedVocab.hanzi, onSuccess]);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-indigo-500/40 bg-[#141827] p-5 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
              <PenTool className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">Kỹ Năng Viết Nét (写字)</h3>
              <p className="text-xs text-slate-400">
                {reasonVi || 'Vẽ theo nét chữ Hán bằng chuột hoặc tay để nhận +XP Viết!'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Character Selector Strip */}
        {!initialChar && (
          <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3">
            {WRITABLE_CHARS.slice(0, 8).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVocab(v)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-hanzi font-bold shrink-0 cursor-pointer ${
                  selectedVocab.id === v.id
                    ? 'bg-indigo-500/30 border-indigo-400 text-white'
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                {v.writableChar}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col items-center">
          <div className="text-center mb-2">
            <span className="text-2xl mr-2">{selectedVocab.icon}</span>
            <span className="font-hanzi text-2xl font-black text-amber-300">{charToWrite}</span>
            <span className="text-xs text-slate-300 ml-2">
              ({selectedVocab.pinyin} — {selectedVocab.meaningVi})
            </span>
          </div>

          {/* Hanzi Canvas Box */}
          <div className="relative rounded-2xl bg-[#0b0e18] border-2 border-indigo-500/40 p-2 shadow-inner">
            {/* Crosshair grid guides */}
            <div className="pointer-events-none absolute inset-2 border border-dashed border-slate-800 rounded-xl" />
            <div ref={containerRef} className="relative z-10 cursor-crosshair touch-none" />
          </div>

          <div className="flex items-center justify-between w-full mt-3 text-xs">
            <button
              type="button"
              onClick={() => writerRef.current?.animateCharacter()}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Xem mẫu nét viết
            </button>
            <span className="text-slate-400">
              {completed ? (
                <span className="text-emerald-400 font-bold">✓ Chuẩn nét! +25 XP Viết</span>
              ) : (
                `Lỗi nét: ${mistakes}`
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   3. WECHAT READING & PINYIN IME MODAL (阅读 & 打字)
   ========================================================= */
interface WeChatModalProps {
  task: WeChatTask;
  hidePinyin: boolean;
  onComplete: (reward: number) => void;
  onClose: () => void;
}

export const WeChatModal: React.FC<WeChatModalProps> = ({
  task,
  hidePinyin,
  onComplete,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [sent, setSent] = useState(false);
  const arch = CUSTOMER_ARCHETYPES[task.archetypeId];

  const normalized = input.toLowerCase().replace(/[^a-z]/g, '');
  const matchingCandidates = task.candidates.filter(
    (c) => normalized.length > 0 && c.pinyin.startsWith(normalized)
  );

  const handlePickCandidate = (cand: { pinyin: string; hanzi: string; vi: string }) => {
    if (cand.pinyin === task.targetPinyin) {
      setSent(true);
      speakChinese(cand.hanzi, 0.9);
      setTimeout(() => onComplete(task.rewardMoney), 800);
    } else {
      setInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/40 bg-[#111622] overflow-hidden shadow-2xl animate-pop">
        {/* Fake WeChat Header */}
        <div className="bg-emerald-700/30 border-b border-emerald-500/30 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold text-white">
                WeChat Phố Hoa — {arch.nameVi} ({arch.nameZh})
              </h3>
              <p className="text-[11px] text-emerald-200/80">Kỹ năng Đọc (阅读) + Gõ Pinyin (打字)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-300 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Area */}
        <div className="p-4 space-y-4">
          <div className="flex items-start gap-2.5">
            <CharacterAvatar id={arch.id} mood="happy" size={44} />
            <div className="flex-1 rounded-2xl rounded-tl-none bg-slate-800/90 border border-slate-700 p-3">
              <div className="font-hanzi text-base font-bold text-white">{task.incomingHanzi}</div>
              {(!hidePinyin || showHint) && (
                <div className="text-xs text-amber-300 mt-1">{task.incomingPinyin}</div>
              )}
              {showHint && (
                <div className="text-xs text-emerald-300 mt-1 pt-1 border-t border-slate-700">
                  {task.incomingVi}
                </div>
              )}
              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => speakChinese(task.incomingHanzi, 0.85)}
                  className="text-[11px] text-sky-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe tin nhắn
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="text-[11px] text-amber-300 hover:underline cursor-pointer"
                >
                  Dịch gợi ý
                </button>
              </div>
            </div>
          </div>

          {sent && (
            <div className="flex justify-end">
              <div className="rounded-2xl rounded-tr-none bg-emerald-600 text-white px-4 py-2 font-hanzi font-bold text-base shadow">
                {task.targetHanzi} ✓ (+{task.rewardMoney}¥)
              </div>
            </div>
          )}

          {/* Built-in Pinyin IME Box */}
          {!sent && (
            <div className="rounded-xl bg-[#0a0d16] border border-slate-700 p-3 space-y-2.5">
              <p className="text-xs text-amber-200 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> {task.promptVi}
              </p>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Gõ Pinyin không dấu (VD: ${task.targetPinyin})...`}
                autoFocus
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-600 focus:border-emerald-400 outline-none text-sm text-white font-mono-num"
              />

              {/* IME Candidate Bar */}
              <div className="min-h-11 rounded-lg bg-slate-900/80 border border-slate-800 px-2.5 py-1.5 flex items-center gap-2 flex-wrap">
                <span className="text-[10px] text-slate-500 uppercase font-bold">Bộ gõ Hán:</span>
                {matchingCandidates.length > 0 ? (
                  matchingCandidates.map((cand, idx) => (
                    <button
                      key={cand.pinyin}
                      type="button"
                      onClick={() => handlePickCandidate(cand)}
                      className="px-2.5 py-1 rounded-md bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 text-white text-sm font-hanzi font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="text-[10px] text-emerald-300 font-mono-num">{idx + 1}.</span>
                      {cand.hanzi}
                      <span className="text-[10px] font-sans font-normal text-slate-300">
                        ({cand.vi})
                      </span>
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-slate-500 italic">
                    Gõ chữ cái Pinyin để hiện chữ Hán gợi ý...
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
