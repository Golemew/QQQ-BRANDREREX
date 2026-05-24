import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { initAnalytics } from "@/lib/analytics";
import { X, ChevronDown, ChevronUp, Lock } from "lucide-react";

const CONSENT_KEY = "branderex_cookie_prefs";

interface CookiePrefs {
  analytics: boolean;
  marketing: boolean;
  personalization: boolean;
  performance: boolean;
}

const DEFAULT_PREFS: CookiePrefs = {
  analytics: true,
  marketing: true,
  personalization: true,
  performance: true,
};

function loadPrefs(): CookiePrefs | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookiePrefs;
  } catch {
    return null;
  }
}

function savePrefs(prefs: CookiePrefs) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
}

const categories = [
  {
    key: "essential" as const,
    label: "Strictly Necessary",
    always: true,
    description:
      "These cookies are required for the website to function and cannot be disabled. They are set in response to actions you take — such as filling in forms or navigating pages — and carry no personally identifiable information.",
  },
  {
    key: "analytics" as const,
    label: "Analytics & Measurement",
    always: false,
    description:
      "Allow us to measure visits and traffic sources so we can evaluate and improve the performance of our website. All information is aggregated and therefore anonymous. If you do not allow these cookies, we will not know when you visited our site.",
  },
  {
    key: "marketing" as const,
    label: "Marketing & Advertising",
    always: false,
    description:
      "Used to track visitors across websites to display relevant and personalized advertisements. These cookies help us measure the effectiveness of advertising campaigns and limit how often you see an ad.",
  },
  {
    key: "personalization" as const,
    label: "Personalization",
    always: false,
    description:
      "Enable the website to remember choices you make (such as language or region) and provide enhanced, more personalized features. These cookies may also be used to provide services you have requested.",
  },
  {
    key: "performance" as const,
    label: "Performance & Functionality",
    always: false,
    description:
      "Used to enhance the performance and functionality of our website. While non-essential, disabling them may affect how certain features render or respond during your visit.",
  },
];

function Toggle({ on, locked, onChange }: { on: boolean; locked?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-checked={on}
      role="switch"
      disabled={locked}
      onClick={() => !locked && onChange?.(!on)}
      data-testid={locked ? "toggle-locked" : `toggle-${on ? "on" : "off"}`}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus:outline-none
        ${locked ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
        ${on ? "bg-[#8b0000]" : "bg-gray-400/50"}`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform
          ${on ? "translate-x-4" : "translate-x-1"}`}
      />
    </button>
  );
}

function CategoryRow({
  cat,
  value,
  onChange,
}: {
  cat: (typeof categories)[number];
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <div className="flex items-center justify-between gap-4 py-3 px-1">
        <button
          type="button"
          className="flex items-center gap-2 text-left flex-1 min-w-0 group"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-sm font-semibold text-white group-hover:text-white/80 transition-colors truncate">
            {cat.label}
          </span>
          {open ? (
            <ChevronUp className="w-3.5 h-3.5 text-white/40 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-white/40 shrink-0" />
          )}
        </button>
        <div className="flex items-center gap-2 shrink-0">
          {cat.always && <Lock className="w-3 h-3 text-white/30" />}
          <Toggle on={cat.always ? true : value} locked={cat.always} onChange={onChange} />
        </div>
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
            <p className="text-xs text-white/50 leading-relaxed pb-3 px-1">{cat.description}</p>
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
  prefs: CookiePrefs;
  onSave: (p: CookiePrefs) => void;
  onClose: () => void;
}) {
  const [local, setLocal] = useState<CookiePrefs>({ ...prefs });

  function set(key: keyof CookiePrefs, val: boolean) {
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
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
        data-testid="cookie-modal"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="text-sm font-bold text-white">Cookie Preferences</h2>
            <p className="text-xs text-white/40 mt-0.5">Manage how we use cookies on this site</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/30 hover:text-white/70 transition-colors"
            data-testid="button-cookie-modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2 max-h-[60vh] overflow-y-auto">
          {categories.map((cat) => (
            <CategoryRow
              key={cat.key}
              cat={cat}
              value={cat.always ? true : local[cat.key as keyof CookiePrefs] ?? true}
              onChange={(v) => !cat.always && set(cat.key as keyof CookiePrefs, v)}
            />
          ))}
        </div>

        <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-white/20 text-white/60 hover:text-white hover:bg-white/5 text-xs"
            onClick={() =>
              onSave({ analytics: false, marketing: false, personalization: false, performance: false })
            }
            data-testid="button-reject-all"
          >
            Reject All Optional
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
  const [prefs, setPrefs] = useState<CookiePrefs>(DEFAULT_PREFS);

  useEffect(() => {
    const stored = loadPrefs();
    if (!stored) {
      setBannerVisible(true);
    } else {
      setPrefs(stored);
      if (stored.analytics || stored.marketing) initAnalytics();
    }
  }, []);

  function acceptAll() {
    const p = DEFAULT_PREFS;
    savePrefs(p);
    setPrefs(p);
    setBannerVisible(false);
    initAnalytics();
  }

  function handleSavePrefs(p: CookiePrefs) {
    savePrefs(p);
    setPrefs(p);
    setModalOpen(false);
    setBannerVisible(false);
    if (p.analytics || p.marketing) initAnalytics();
  }

  return (
    <>
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-[200] border-t border-white/10 bg-[#181818]/97 backdrop-blur-sm"
            data-testid="cookie-consent-banner"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-4 flex flex-row sm:flex-col md:flex-row items-center gap-2 sm:gap-4">
              <p className="text-[11px] sm:text-sm text-white/70 leading-snug sm:leading-relaxed flex-1">
                We use cookies to improve your experience, measure site performance, and support our marketing efforts.
                By continuing to browse, you consent to our use of cookies in accordance with our{" "}
                <span className="underline underline-offset-2 cursor-default text-white/50">Cookie Policy</span>.
              </p>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-wrap justify-end sm:justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-white/60 hover:text-white hover:bg-white/10 text-xs underline underline-offset-2"
                  onClick={() => setModalOpen(true)}
                  data-testid="button-manage-cookies"
                >
                  Manage preferences
                </Button>
                <Button
                  size="sm"
                  className="bg-[#8b0000] hover:bg-[#a50000] text-white text-xs px-5"
                  onClick={acceptAll}
                  data-testid="button-cookie-accept"
                >
                  Accept All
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

export function useConsentOnMount() {
  useEffect(() => {
    const stored = loadPrefs();
    if (stored && (stored.analytics || stored.marketing)) {
      initAnalytics();
    }
  }, []);
}
