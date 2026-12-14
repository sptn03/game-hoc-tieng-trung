import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PwaInstallButtonProps {
  variant?: 'banner' | 'compact';
}

export const PwaInstallButton: React.FC<PwaInstallButtonProps> = ({ variant = 'compact' }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const isIos =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent) &&
    !(window as unknown as { MSStream?: unknown }).MSStream;

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone) {
      setIsInstalled(true);
      return;
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      {variant === 'banner' ? (
        <button
          type="button"
          onClick={handleClick}
          className="mt-4 w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-500 hover:to-teal-500 border-b-4 border-sky-800 active:border-b-2 active:translate-y-0.5 text-white text-xs sm:text-sm font-black shadow-md inline-flex items-center justify-center gap-2 cursor-pointer transition"
        >
          <Download className="w-4 h-4" />
          📲 Cài App Lên Điện Thoại (Android & iPhone • Full-Screen)
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          title="Cài App lên điện thoại (PWA)"
          className="px-2.5 py-2 rounded-2xl bg-sky-600 hover:bg-sky-500 border-2 border-sky-700 border-b-4 active:border-b-2 active:translate-y-0.5 text-white text-xs font-black shadow inline-flex items-center gap-1 cursor-pointer"
        >
          <Smartphone className="w-4 h-4" />
          <span className="hidden md:inline">Cài App</span>
        </button>
      )}

      {showGuide && (
        <div className="fixed inset-0 z-[60] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border-2 border-sky-300 bg-white text-slate-800 p-6 shadow-2xl animate-pop">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <img src="/icons/icon-192.png" alt="App Icon" className="w-11 h-11 rounded-2xl shadow" />
                <div>
                  <h3 className="text-base font-black text-slate-900">📲 Cài App Công Xưởng 4.0</h3>
                  <p className="text-xs text-slate-500">Chơi toàn màn hình mượt như app thật!</p>
                </div>
              </div>
              <button type="button" onClick={() => setShowGuide(false)} className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIos ? (
              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 font-bold">
                  🍎 Hướng dẫn cho iPhone / iPad (Safari):
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong>Bước 1:</strong> Bấm nút <Share className="w-3.5 h-3.5 inline text-sky-600 mx-0.5" />{' '}
                  <strong>Chia sẻ (Share)</strong> ở thanh dưới cùng Safari.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong>Bước 2:</strong> Cuộn xuống chọn <strong>"Thêm vào Màn hình chính" (Add to Home Screen)</strong> → Bấm <strong>Thêm</strong> là xong!
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 font-bold">
                  🤖 Hướng dẫn cho Android (Chrome / Edge / Cốc Cốc):
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong>Bước 1:</strong> Bấm biểu tượng menu <strong>⋮</strong> (góc trên bên phải trình duyệt).
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong>Bước 2:</strong> Chọn <strong>"Cài đặt ứng dụng"</strong> hoặc <strong>"Thêm vào màn hình chính"</strong> → Bấm <strong>Cài đặt</strong> là xong!
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black cursor-pointer"
            >
              Đã hiểu!
            </button>
          </div>
        </div>
      )}
    </>
  );
};
