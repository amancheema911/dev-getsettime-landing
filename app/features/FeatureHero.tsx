"use client";

import { useEffect, useState, type ReactNode, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const createIcon = (children: ReactNode) =>

function Icon({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
};

const ArrowRight = createIcon(<path d="M5 12h14m-6-6 6 6-6 6" />);
const BadgeCheck = createIcon(
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const Check = createIcon(<path d="m5 12 4 4L19 6" />);
const Clock = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);
const Globe = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
  </>,
);
const RefreshCw = createIcon(
  <>
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </>,
);
const Video = createIcon(
  <>
    <path d="m16 10 5-3v10l-5-3" />
    <rect x="3" y="5" width="13" height="14" rx="2" />
  </>,
);

type AccentKey = "indigo" | "teal" | "sky" | "slate";

interface AccentTheme {
  avatar: string;
  verified: string;
  badge: string;
  slotActive: string;
  confirmBtn: string;
  soft: string;
  dot: string;
  ring: string;
  label: string;
  chrome: string;
}

const ACCENTS: Record<AccentKey, AccentTheme> = {
  indigo: {
    avatar: "bg-gradient-to-br from-indigo-600 to-indigo-500 shadow-indigo-500/25",
    verified: "text-indigo-600",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    slotActive: "border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-600/20",
    confirmBtn: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/25",
    soft: "bg-indigo-50/90 border-indigo-200",
    dot: "bg-indigo-600",
    ring: "ring-2 ring-offset-1 ring-indigo-600",
    label: "text-indigo-800 font-semibold",
    chrome: "from-indigo-600 via-indigo-500 to-cyan-500",
  },
  teal: {
    avatar: "bg-gradient-to-br from-teal-600 to-emerald-500 shadow-teal-500/25",
    verified: "text-teal-600",
    badge: "bg-teal-50 text-teal-700 border-teal-200",
    slotActive: "border-teal-600 bg-teal-600 text-white shadow-sm shadow-teal-600/20",
    confirmBtn: "bg-teal-600 hover:bg-teal-700 shadow-teal-600/25",
    soft: "bg-teal-50/90 border-teal-200",
    dot: "bg-teal-600",
    ring: "ring-2 ring-offset-1 ring-teal-600",
    label: "text-teal-800 font-semibold",
    chrome: "from-teal-600 via-emerald-500 to-cyan-500",
  },
  sky: {
    avatar: "bg-gradient-to-br from-sky-600 to-cyan-500 shadow-sky-500/25",
    verified: "text-sky-600",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    slotActive: "border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/20",
    confirmBtn: "bg-sky-600 hover:bg-sky-700 shadow-sky-600/25",
    soft: "bg-sky-50/90 border-sky-200",
    dot: "bg-sky-600",
    ring: "ring-2 ring-offset-1 ring-sky-600",
    label: "text-sky-800 font-semibold",
    chrome: "from-sky-600 via-cyan-500 to-indigo-500",
  },
  slate: {
    avatar: "bg-slate-900 shadow-slate-900/25",
    verified: "text-slate-800",
    badge: "bg-slate-100 text-slate-800 border-slate-300",
    slotActive: "border-slate-900 bg-slate-900 text-white shadow-sm",
    confirmBtn: "bg-slate-900 hover:bg-slate-800 shadow-slate-900/20",
    soft: "bg-slate-100 border-slate-300",
    dot: "bg-slate-900",
    ring: "ring-2 ring-offset-1 ring-slate-900",
    label: "text-slate-900 font-semibold",
    chrome: "from-slate-800 via-slate-700 to-indigo-600",
  },
};

const WEEK_DAYS = [
  { label: "Tue", num: 8 },
  { label: "Wed", num: 9 },
  { label: "Thu", num: 10 },
  { label: "Fri", num: 11 },
  { label: "Mon", num: 14 },
] as const;

const TIME_SLOTS = ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"] as const;

const SWATCHES: { id: AccentKey; name: string }[] = [
  { id: "indigo", name: "Indigo" },
  { id: "teal", name: "Teal" },
  { id: "sky", name: "Sky" },
  { id: "slate", name: "Slate" },
];

const HOSTS = [
  { initials: "EH", tone: "from-indigo-600 to-indigo-500", name: "Ethan Harris" },
  { initials: "ML", tone: "from-teal-500 to-emerald-500", name: "Maya Lin" },
  { initials: "LB", tone: "from-sky-500 to-cyan-500", name: "Liam Brooks" },
];

export default function FeatureHero() {
  const [accent, setAccent] = useState<AccentKey>("indigo");
  const [selectedDay] = useState<(typeof WEEK_DAYS)[number]>(WEEK_DAYS[2]);
  const [selectedTime] = useState<(typeof TIME_SLOTS)[number]>("11:00 AM");
  const [booked, setBooked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const theme = ACCENTS[accent];

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!booked) return;
    const id = window.setTimeout(() => setBooked(false), 2000);
    return () => window.clearTimeout(id);
  }, [booked]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAccent((prev) => {
        const index = SWATCHES.findIndex((swatch) => swatch.id === prev);
        const next = SWATCHES[(index + 1) % SWATCHES.length];
        return next.id;
      });
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="feature-hero-stage relative mx-auto w-full select-none max-w-[600px]">        
      <div className="relative min-h-[520px] sm:min-h-[560px]">
        {/* Team routing signal */}
        <div className="fh-float-a absolute top-0 left-0 z-20 w-[220px] sm:w-[250px]">
          <div className="fh-panel rounded-2xl p-3.5">           
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {HOSTS.map((host) => (
                  <div key={host.initials} title={host.name} className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white ring-2 ring-white ${host.tone}`}>
                    {host.initials}
                  </div>
                ))}
              </div>
              <div className="min-w-0">
                <div className="truncate text-[12px] font-bold text-slate-900">Smart Team Routing</div>
                <div className="text-[10px] text-slate-500">3 hosts synced · 0 conflicts</div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50 px-2.5 py-2 text-[10px] font-semibold">
              <span className="inline-flex items-center gap-1 text-slate-600">
                <Globe className="h-3 w-3 text-indigo-600" />
                EST 09:30
              </span>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <span className="text-indigo-700">GMT 14:30</span>
            </div>
          </div>
        </div>

        {/* Brand accent slideshow */}
        <div className="fh-float-b absolute top-2 right-0 z-20 w-[168px] sm:w-[180px]">
          <div className="fh-panel overflow-hidden rounded-2xl p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="text-xs font-bold tracking-wide text-slate-500 uppercase">Brand accent</div>              
            </div>

            <div className="grid grid-cols-4 gap-1">
              {SWATCHES.map((swatch) => {
                const selected = accent === swatch.id;
                const t = ACCENTS[swatch.id];
                return (
                  <div
                    key={swatch.id}
                    className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-1 transition-all duration-500 ${
                      selected ? t.soft : "border-slate-200 bg-white"
                    }`}
                    aria-current={selected ? "true" : undefined}
                  >
                    <span className={`w-full h-3 rounded-full ${t.dot} ${selected ? t.ring : ""}`} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Central booking page */}
        <div className="absolute top-[92px] left-1/2 z-10 w-[min(100%,340px)] -translate-x-1/2 sm:top-[100px] sm:w-[360px]">
          <div className="fh-anchor overflow-hidden rounded-[1.35rem]">
            <div className={`relative fh-sheen flex items-center gap-2 bg-gradient-to-r px-3.5 py-2.5 ${theme.chrome}`}>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                <span className="h-2 w-2 rounded-full bg-white/55" />
                <span className="h-2 w-2 rounded-full bg-white/40" />
              </div>
              <div className="ml-1 flex min-w-0 flex-1 items-center rounded-md bg-white/15 px-2.5 py-1 text-[10px] font-medium text-white/95 ring-1 ring-white/20">
                <span className="truncate">yourdomain.com/ethan-harris</span>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md transition-all ${theme.avatar}`}>
                      EH
                    </div>
                    <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-slate-900">Ethan Harris</h3>
                      <BadgeCheck className={`h-4 w-4 ${theme.verified}`} />
                    </div>
                    <div className="text-xs text-slate-500">Strategy consult · 30 min</div>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${theme.badge}`}>
                  <Video className="h-3 w-3" />
                  Meet
                </span>
              </div>

              <div className="mb-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">Pick a day</span>
                  <span className="text-[10px] font-medium text-slate-400">Dec 2026 · EST</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {WEEK_DAYS.map((day) => {
                    const selected = day.num === selectedDay.num;
                    return (
                      <span key={day.num} className={`flex flex-col items-center rounded-xl px-1 py-2 transition-all ${ selected ? "bg-slate-900 text-white shadow-sm" : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60"}`}>
                        <span className={`text-[9px] font-semibold uppercase ${selected ? "text-slate-300" : "text-slate-400"}`}>{day.label}</span>
                        <span className="mt-0.5 text-xs font-bold">{day.num}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Clock className="h-3 w-3 text-slate-400" />
                    {selectedDay.label}, Dec {selectedDay.num}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-600">4 open</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const selected = slot === selectedTime;
                    return (
                      <span key={slot} className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition-all ${selected ? `font-bold ${theme.slotActive}` : "border-slate-200 bg-white font-semibold text-slate-700 hover:border-indigo-300"}`}>                      
                        {slot}
                        {selected ? <Check className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Selected</span>
                  <span className="block truncate text-xs font-bold text-slate-900">
                    {selectedDay.label}, Dec {selectedDay.num} · {selectedTime}
                  </span>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white shadow-md transition-all ${theme.confirmBtn}`}>                  
                      Confirm
                      <ArrowRight className="h-3.5 w-3.5" />                  
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Intake + sync signal */}
        <div className="fh-float-c absolute bottom-0 left-0 z-20 w-[230px] sm:w-[250px]">
          <div className="fh-panel rounded-2xl p-3.5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-400 text-[11px] font-bold text-white shadow-sm shadow-indigo-500/30">SJ</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate text-xs font-bold text-slate-900">Sarah Jenkins</div>                  
                </div>
                <div className="truncate text-[11px] text-slate-500">Intake complete · VP Ops</div>
              </div>
            </div>
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">40 seats</span>
              <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">Team routing</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px]">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                <RefreshCw className="h-3 w-3 text-emerald-600" />
                Calendar synced
              </span>
              <span className="font-semibold text-emerald-600">Instant</span>
            </div>
          </div>
        </div>

        {/* Outcome chip */}
        <div className="fh-float-b absolute right-0 bottom-6 z-20 w-[168px] sm:bottom-8 sm:w-[180px]">
          <div className="fh-panel rounded-2xl p-3">
            <div className="mb-1 text-xs font-bold tracking-wide text-slate-500 uppercase">Show-up lift</div>
            <div className="flex items-end gap-1">
              <span className="text-2xl font-black tracking-tight text-slate-900">+38%</span>
              <span className="mb-1 text-[10px] font-semibold text-emerald-600">vs last quarter</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[72%] rounded-full bg-indigo-500" />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`pointer-events-none absolute right-3 bottom-3 z-30 transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="rounded-xl bg-slate-900 px-3 py-2 text-[11px] font-medium text-white shadow-xl">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {toast ?? "Saved"}
        </div>
      </div>
    </div>
  );
}
