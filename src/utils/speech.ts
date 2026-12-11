// Speech synthesis (Chinese TTS), Speech Recognition (zh-CN), and synthesized retro-modern game SFX

let cachedZhVoice: SpeechSynthesisVoice | null = null;

function findBestChineseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  // Prefer zh-CN neural/natural voices
  const zhCN = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('zh-cn'));
  if (zhCN.length > 0) {
    const preferred = zhCN.find((v) => /xiaoxiao|yunxi|google|ting-ting|natural/i.test(v.name));
    cachedZhVoice = preferred || zhCN[0];
    return cachedZhVoice;
  }
  const anyZh = voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
  cachedZhVoice = anyZh || null;
  return cachedZhVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    findBestChineseVoice();
  };
}

export function speakChinese(text: string, rate = 0.88, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = Math.max(0.55, Math.min(1.25, rate));
    utter.pitch = 1.02;
    const voice = cachedZhVoice || findBestChineseVoice();
    if (voice) utter.voice = voice;
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startChineseListening(
  onTranscript: (transcript: string) => void,
  onError: (msg: string) => void,
  onEnd: () => void
): () => void {
  if (typeof window === 'undefined') {
    onError('Trình duyệt không hỗ trợ micro.');
    return () => {};
  }
  const w = window as unknown as Record<string, new () => {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
    onerror: ((ev: { error: string }) => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
  }>;

  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!SR) {
    onError('Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chế độ Im Lặng bên dưới!');
    onEnd();
    return () => {};
  }

  const recognition = new SR();
  recognition.lang = 'zh-CN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  recognition.onresult = (event) => {
    const res = event.results[0];
    if (res && res[0]) {
      onTranscript(res[0].transcript);
    }
  };
  recognition.onerror = (event) => {
    if (event.error === 'not-allowed') {
      onError('Bạn chưa cấp quyền Micro. Có thể bật Chế độ Im Lặng để chọn câu!');
    } else if (event.error === 'no-speech') {
      onError('Chưa nghe thấy giọng nói, thử bấm mic nói lại nhé!');
    } else {
      onError(`Lỗi micro (${event.error}). Dùng Chế độ Im Lặng để tiếp tục!`);
    }
  };
  recognition.onend = () => {
    onEnd();
  };

  try {
    recognition.start();
  } catch {
    onError('Không thể mở micro lúc này.');
    onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}

// Crisp Web Audio API game sound effects
let audioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSfx(type: 'coin' | 'ding' | 'error' | 'click' | 'repair' | 'levelup' | 'cook', muted = false): void {
  if (muted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'coin') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(987.77, now); // B5
    osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.28);
  } else if (type === 'ding') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.2);
  } else if (type === 'error') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.start(now);
    osc.stop(now + 0.25);
  } else if (type === 'repair') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(660, now + 0.07);
    osc.frequency.setValueAtTime(880, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'levelup') {
    osc.type = 'triangle';
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
    });
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.start(now);
    osc.stop(now + 0.45);
  } else if (type === 'cook') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.12);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.start(now);
    osc.stop(now + 0.15);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}
