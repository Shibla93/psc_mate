import { useEffect, useState } from "react";
import { Download, RefreshCw, WifiOff, X } from "lucide-react";
import { useRegisterSW } from "virtual:pwa-register/react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const INSTALL_DISMISSED_KEY = "psc_mate_install_dismissed";

const isUnsupportedInstallBrowser = () => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  // Samsung Internet generates WebAPKs with an older targetSdkVersion (triggers Play Protect warnings).
  // In-app webviews (WhatsApp / Instagram / Facebook) also break PWA install flows.
  return /SamsungBrowser|Instagram|FBAN|FBAV|WhatsApp/i.test(ua);
};

export function PwaManager() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installDismissed, setInstallDismissed] = useState(
    () => sessionStorage.getItem(INSTALL_DISMISSED_KEY) === "1"
  );

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    const handleBeforeInstall = (e: Event) => {
      if (isUnsupportedInstallBrowser()) {
        return;
      }
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setInstallPrompt(null);
    }
  };

  const handleDismissInstall = () => {
    sessionStorage.setItem(INSTALL_DISMISSED_KEY, "1");
    setInstallDismissed(true);
  };

  return (
    <>
      {isOffline && (
        <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-md">
          <WifiOff size={14} />
          <span>
            You are offline. Viewing previously cached content — changes will
            require internet.
          </span>
        </div>
      )}

      {needRefresh && (
        <div className="fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-indigo-200 bg-white p-4 shadow-xl dark:border-indigo-800 dark:bg-slate-900 md:bottom-5">
          <RefreshCw size={18} className="shrink-0 text-indigo-600" />
          <div className="flex-1 text-xs">
            <p className="font-bold text-slate-900 dark:text-white">
              App Update Available
            </p>
            <p className="mt-0.5 text-slate-500 dark:text-slate-400">
              Reload to get the latest PSC Mate features.
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateServiceWorker(true)}
            className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Update
          </button>
          <button
            type="button"
            onClick={() => setNeedRefresh(false)}
            aria-label="Dismiss update notification"
            className="text-slate-400 hover:text-slate-600"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {installPrompt && !installDismissed && !needRefresh && (
        <div className="fixed bottom-20 left-4 right-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-indigo-200 bg-white p-3.5 shadow-xl dark:border-indigo-800 dark:bg-slate-900 md:bottom-5 md:left-auto md:right-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Download size={17} />
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-slate-900 dark:text-white">
              Install PSC Mate App
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Use PSC Mate like a mobile app on your phone.
            </p>
          </div>
          <button
            type="button"
            onClick={handleInstallClick}
            className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Install
          </button>
          <button
            type="button"
            onClick={handleDismissInstall}
            aria-label="Dismiss install banner"
            className="text-slate-400 hover:text-slate-600"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
