import React, { useEffect, useState } from 'react';
import { RotateCw, Maximize } from 'lucide-react';

export const LandscapeGuard: React.FC = () => {
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const portrait = h > w && w < 768;
      setIsPortraitMobile(portrait);
      if (!portrait) setDismissed(false);
    };
    check();
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, []);

  const tryLockLandscape = async () => {
    try {
      const docEl = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void>;
      };
      if (!document.fullscreenElement) {
        if (docEl.requestFullscreen) {
          await docEl.requestFullscreen();
        } else if (docEl.webkitRequestFullscreen) {
          await docEl.webkitRequestFullscreen();
        }
      }
      const ori = screen.orientation as ScreenOrientation & {
        lock?: (o: string) => Promise<void>;
      };
      if (ori && typeof ori.lock === 'function') {
        await ori.lock('landscape');
      }
    } catch {
      // iOS Safari or restricted browsers don't allow programmatic orientation lock; user rotates phone manually
    }
  };

  if (!isPortraitMobile || dismissed) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-slate-950/95 backdrop-blur-md text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 rounded-3xl bg-sky-500/20 border-2 border-sky-400 flex items-center justify-center mb-5 animate-bounce">
        <RotateCw className="w-10 h-10 text-sky-300" />
      </div>
      <h2 className="text-xl font-black mb-2">📱 Xoay Ngang Điện Thoại Nhé!</h2>
      <p className="text-xs text-slate-300 max-w-xs leading-relaxed mb-6">
        Xưởng Điện Tử 4.0 có 6 khu vực rộng rãi — xoay ngang màn hình để nhìn rõ toàn bộ dây chuyền SMT, Căng-tin & Container, bấm cực đã tay!
      </p>

      <button
        type="button"
        onClick={tryLockLandscape}
        className="w-full max-w-xs py-3 px-5 rounded-2xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 active:border-b-2 text-white text-sm font-black shadow-lg inline-flex items-center justify-center gap-2 cursor-pointer mb-3"
      >
        <Maximize className="w-4 h-4" /> 🔄 Xoay Ngang & Toàn Màn Hình
      </button>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-xs font-bold text-slate-400 hover:text-white underline cursor-pointer mt-1"
      >
        Tạm thời vẫn chơi dọc →
      </button>
    </div>
  );
};
