import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, ChevronDown, ChevronUp, Lock } from "lucide-react";

const PREFS_KEY = "branderex_optional_prefs";

interface OptionalPrefs {
  personalization: boolean;
  performance: boolean;
  thirdParty: boolean;
}

const DEFAULT_PREFS: OptionalPrefs = {
  personalization: true,
  performance: true,
  thirdParty: true,
};

function loadPrefs(): OptionalPrefs | null {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? (JSON.parse(raw) as OptionalPrefs) : null;
  } catch {
    return null;
  }
}

function savePrefs(prefs: OptionalPrefs) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

const optionalCategories = [
  {
    key: "personalization" as const,
    label: "Personalization",
    description:
      "Allows the site to remember your preferences and display content tailored to your previous interactions, such as language settings and layout choices.",
  },
  {
    key: "performance" as const,
    label: "Performance Enhancements",
    description:
      "Enables optional optimizations such as resource prefetching and adaptive loading. Disabling these cookies will not affect core site functionality.",
  },
  {
    key: "thirdParty" as const,
    label: "Third-Party Integrations",
    description:
      "Permits the use of embedded content from third-party providers, including booking widgets and external media. Some features may be limited if disabled.",
  },
];

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-checked={on}
      role="switch"
      onClick={() => onChange(!on)}
      data-testid={`toggle-${on ? "on" : "off"}`}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${on ? "bg-[#8b0000]" : "bg-white/20"}`}
    >
      <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-1"}`} />
    </button>
  );
}

function CategoryRow({
  cat,
  value,
  onChange,
}: {
  cat: (typeof optionalCategories)[number];
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/8 last:border-0">
      <div className="flex items-center justify-between gap-4 py-3 px-1">
        <button
          type="button"
          className="flex items-center gap-2 text-left flex-1 min-w-0 group"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
            {cat.label}
          </span>
          {open ? (
            <ChevronUp className="w-3.5 h-3.5 text-white/30 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-white/30 shrink-0" />
          )}
        </button>
        <Toggle on={value} onChange={onChange} />
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-xs text-white/45 leading-relaxed pb-3 px-1">{cat.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PreferencesModal({
  prefs,
  onSave,
  onClose,
}: {
  prefs: OptionalPrefs;
  onSave: (p: OptionalPrefs) => void;
  onClose: () => void;
}) {
  const [local, setLocal] = useState<OptionalPrefs>({ ...prefs });

  function set(key: keyof OptionalPrefs, val: boolean) {
    setLocal((p) => ({ ...p, [key]: val }));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      data-testid="cookie-modal-overlay"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md bg-[#161616] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        data-testid="cookie-modal"
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-white/8">
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide">Cookie Preferences</h2>
            <p className="text-xs text-white/40 mt-0.5 leading-relaxed">
              Manage optional cookies. Core analytics are always active.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/25 hover:text-white/60 transition-colors mt-0.5 ml-4 shrink-0"
            data-testid="button-cookie-modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-1">
          <div className="border-b border-white/8 py-3 px-1 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white/50">Essential &amp; Analytics</span>
              <Lock className="w-3 h-3 text-white/25" />
            </div>
            <span className="text-xs text-white/30 font-medium">Always active</span>
          </div>

          {optionalCategories.map((cat) => (
            <CategoryRow
              key={cat.key}
              cat={cat}
              value={local[cat.key]}
              onChange={(v) => set(cat.key, v)}
            />
          ))}
        </div>

        <div className="px-5 py-4 border-t border-white/8 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-white/15 text-white/50 hover:text-white hover:bg-white/5 text-xs"
            onClick={() => onSave({ personalization: false, performance: false, thirdParty: false })}
            data-testid="button-reject-optional"
          >
            Disable Optional
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-[#8b0000] hover:bg-[#a50000] text-white text-xs"
            onClick={() => onSave(local)}
            data-testid="button-save-prefs"
          >
            Save Preferences
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [prefs, setPrefs] = useState<OptionalPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    const stored = loadPrefs();
    if (!stored) {
      setBannerVisible(true);
    } else {
      setPrefs(stored);
    }
  }, []);

  function handleSavePrefs(p: OptionalPrefs) {
    savePrefs(p);
    setPrefs(p);
    setModalOpen(false);
    setBannerVisible(false);
  }

  function handleDismiss() {
    savePrefs(DEFAULT_PREFS);
    setBannerVisible(false);
  }

  return (
    <>
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-[200] bg-[#0d0d0d] sm:bg-[#111111]/98 border-t border-white/8 backdrop-blur-md"
            data-testid="cookie-consent-banner"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-row items-center gap-3 sm:gap-6">
              <p className="text-[11px] sm:text-xs text-white/55 leading-relaxed flex-1">
                We use cookies to analyze site traffic and enhance your experience. By continuing to browse, you agree to our use of essential and analytics cookies.{" "}
                <button
                  className="underline underline-offset-2 text-white/40 hover:text-white/70 transition-colors whitespace-nowrap"
                  onClick={() => setModalOpen(true)}
                  data-testid="link-cookie-policy"
                >
                  Cookie Policy
                </button>
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-white/40 hover:text-white/80 hover:bg-white/5 text-[11px] sm:text-xs px-3 h-8 whitespace-nowrap"
                  onClick={() => setModalOpen(true)}
                  data-testid="button-manage-cookies"
                >
                  Manage preferences
                </Button>
                <Button
                  size="sm"
                  className="bg-white/10 hover:bg-white/18 text-white/80 hover:text-white text-[11px] sm:text-xs px-3 h-8 border-0 whitespace-nowrap"
                  onClick={handleDismiss}
                  data-testid="button-cookie-dismiss"
                >
                  Got it
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalOpen && (
          <PreferencesModal
            prefs={prefs}
            onSave={handleSavePrefs}
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
