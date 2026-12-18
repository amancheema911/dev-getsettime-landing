"use client";

import { useId, useMemo, useState } from "react";

type Repeat = "daily" | "weekly" | "monthly";
type SessionCount = 4 | 8 | 12;

const packages = [
  { count: 4, description: "Short plan" },
  { count: 8, description: "Standard plan" },
  { count: 12, description: "Extended plan" },
] as const;

const frequencies: { value: Repeat; label: string }[] = [
  { value: "daily", label: "Day" },
  { value: "weekly", label: "Week" },
  { value: "monthly", label: "Month" },
];

const weekdays = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

const providers = [
  { name: "Alex Morgan", slots: ["09:00 AM", "10:00 AM", "11:30 AM", "03:30 PM"] },
  { name: "Jamie Patel", slots: ["09:30 AM", "11:00 AM", "02:00 PM"] },
  { name: "Jordan Shah", slots: ["10:30 AM", "01:00 PM", "04:30 PM"] },
];

const features = [
  {
    icon: "↻",
    title: "Build a flexible treatment schedule",
    description: "Choose 4, 8 or 12 visits, repeating daily, weekly or monthly.",
  },
  {
    icon: "✚",
    title: "Keep care consistent",
    description: "Reserve every session with the same physiotherapist.",
  },
  {
    icon: "✓",
    title: "Book with confidence",
    description: "Show eligible time slots and keep calendar reminders in sync.",
  },
];

type Series = {
  count: SessionCount;
  repeat: Repeat;
  provider: string;
  time: string;
  dates: string[];
};

type Props = {
  /** ISO local calendar date, e.g. "2027-01-04". */
  initialDate?: string;
  /** Optional callback to integrate your booking flow. */
  onConfirm?: (series: Series) => void | Promise<void>;
};

// Use UTC date-only arithmetic so DST/timezone changes cannot shift a visit date.
function parseDate(value: string): Date {
  return new Date(`${value}T12:00:00Z`);
}

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatDate(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(date);
}

export function generateSessionDates(
  start: string,
  count: SessionCount,
  repeat: Repeat,
): Date[] {
  const first = parseDate(start);
  if (!Number.isFinite(first.getTime()) || isoDate(first) !== start) return [];

  return Array.from({ length: count }, (_, i) => {
    const date = new Date(first);
    if (repeat === "monthly") {
      // Keep the original day as the anchor, clamping only shorter months.
      date.setUTCDate(1);
      date.setUTCMonth(date.getUTCMonth() + i);
      const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
      date.setUTCDate(Math.min(first.getUTCDate(), last));
    } else {
      date.setUTCDate(date.getUTCDate() + i * (repeat === "weekly" ? 7 : 1));
    }
    return date;
  });
}

const shortDate = (date: Date) => formatDate(date, { month: "short", day: "numeric" });
const fullDate = (date: Date) => formatDate(date, {
  weekday: "short", month: "short", day: "numeric", year: "numeric",
});

const controlClass =
  "mt-2 h-10 w-full min-w-0 rounded-[9px] border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-60";

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-60";

export default function RecurringPhysiotherapy({
  initialDate = "2026-12-21",
  onConfirm,
}: Props) {
  const headingId = useId();
  const [count, setCount] = useState<SessionCount>(8);
  const [repeat, setRepeat] = useState<Repeat>("weekly");
  const [startDate, setStartDate] = useState(initialDate);
  const [providerIndex, setProviderIndex] = useState(0);
  const [time, setTime] = useState(providers[0].slots[0]);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const provider = providers[providerIndex];
  const dates = useMemo(
    () => generateSessionDates(startDate, count, repeat),
    [startDate, count, repeat],
  );
  const activeIndex = Math.min(selected, Math.max(0, dates.length - 1));
  const activeDate = dates[activeIndex];
  const visibleDates = expanded ? dates : dates.slice(0, 4);

  function resetFeedback() {
    setStatus("");
    setError("");
  }

  function updateWeekday(day: number) {
    if (!dates[0]) return;
    const date = new Date(dates[0]);
    date.setUTCDate(date.getUTCDate() + (day - date.getUTCDay() + 7) % 7);
    setStartDate(isoDate(date));
    setSelected(0);
    resetFeedback();
  }

  async function handleConfirm() {
    if (!dates.length || !provider.slots.includes(time) || pending) return;
    const payload: Series = {
      count,
      repeat,
      provider: provider.name,
      time,
      dates: dates.map(isoDate),
    };
    resetFeedback();
    if (!onConfirm) {
      setStatus(`Demo series prepared: ${count} ${repeat} visits with ${provider.name} at ${time}. No real appointments were created.`);
      return;
    }
    setPending(true);
    try {
      await onConfirm(payload);
      setStatus("Session series submitted successfully.");
    } catch {
      setError("Unable to submit the series. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#e5e4f0] bg-white shadow-xl">          
      <fieldset disabled={pending} className="min-w-0 border-0 p-0">
        <div className="grid gap-4 p-3 sm:p-5 xl:gap-5 xl:p-6">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-xs font-bold">Session package</legend>
            <div className="grid grid-cols-3 gap-2">
              {packages.map((item) => (
                <button
                  type="button"
                  key={item.count}
                  aria-pressed={count === item.count}
                  onClick={() => {
                    setCount(item.count); setSelected(0); setExpanded(false); resetFeedback();
                  }}
                  className={`grid min-w-0 gap-1 rounded-xl border p-2.5 text-left transition-colors sm:px-3 ${focusClass} ${count === item.count ? "border-indigo-200 bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-200" : "border-slate-200 bg-white hover:border-indigo-300"}`}
                >
                  <span className="whitespace-nowrap text-[23px] font-extrabold leading-none tracking-tight">
                    {item.count} <span className="text-[11px] font-semibold tracking-normal">visits</span>
                  </span>
                  <span className="text-[10px] leading-tight text-slate-500">{item.description}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid min-w-0 gap-3 min-[481px]:grid-cols-2">
            <label className="block min-w-0 text-xs font-bold">
              Start date
              <input
                type="date"
                required
                value={startDate}
                onChange={(event) => {
                  setStartDate(event.target.value); setSelected(0); resetFeedback();
                }}
                className={controlClass}
              />
            </label>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-xs font-bold">Repeat every</legend>
              <div className="grid h-10 grid-cols-3 gap-1 rounded-[9px] border border-slate-200 bg-slate-50 p-1">
                {frequencies.map((frequency) => (
                  <button
                    key={frequency.value}
                    type="button"
                    aria-pressed={repeat === frequency.value}
                    onClick={() => {
                      setRepeat(frequency.value); setSelected(0); resetFeedback();
                    }}
                    className={`rounded-md text-[11px] font-semibold transition-colors ${focusClass} ${repeat === frequency.value ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-indigo-600"}`}
                  >
                    {frequency.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="grid min-w-0 gap-3 min-[481px]:grid-cols-2">
            <label className="block min-w-0 text-xs font-bold">
              Physiotherapist
              <select
                className={controlClass}
                value={providerIndex}
                onChange={(event) => {
                  const index = Number(event.target.value);
                  setProviderIndex(index);
                  setTime(providers[index].slots.includes(time) ? time : providers[index].slots[0]);
                  resetFeedback();
                }}
              >
                {providers.map((item, index) => (
                  <option key={item.name} value={index}>{item.name}</option>
                ))}
              </select>
            </label>
            {repeat === "weekly" && (
              <label className="block min-w-0 text-xs font-bold">
                Repeat on
                <select
                  className={controlClass}
                  disabled={!dates.length}
                  value={dates[0]?.getUTCDay() ?? 1}
                  onChange={(event) => updateWeekday(Number(event.target.value))}
                >
                  {weekdays.map((day, index) => <option key={day} value={index}>{day}</option>)}
                </select>
              </label>
            )}
          </div>

          <fieldset className="min-w-0">
            <legend className="mb-2 flex w-full items-center justify-between gap-1 text-xs font-bold">
              Available times
              <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {provider.slots.length} sample slots
              </span>
            </legend>
            <div className="grid grid-cols-2 gap-1.5 min-[481px]:grid-cols-4">
              {provider.slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={time === slot}
                  onClick={() => { setTime(slot); resetFeedback(); }}
                  className={`min-h-[37px] whitespace-nowrap rounded-lg border px-1 py-2 text-xs font-semibold transition-colors min-[481px]:text-[10px] ${focusClass} ${time === slot ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white hover:border-indigo-300"}`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Live session timeline */}
        <div className="border-y border-slate-200 bg-slate-50 p-3 sm:p-5 xl:px-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold tracking-tight">Session timeline</h4>
              <p className="mt-1 text-[11px] text-[#52627b]">
                {dates.length
                  ? `${shortDate(dates[0])} – ${shortDate(dates[dates.length - 1])}, ${dates[dates.length - 1].getUTCFullYear()}`
                  : "Select a valid start date"}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-600">{dates.length} visits</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 min-[481px]:grid-cols-4">
            {visibleDates.map((date, index) => (
              <button
                type="button"
                key={isoDate(date)}
                aria-pressed={activeIndex === index}
                aria-label={`Visit ${index + 1}, ${fullDate(date)}, ${time}`}
                onClick={() => setSelected(index)}
                className={`grid min-w-0 gap-1.5 rounded-[10px] border p-2.5 text-left transition-colors sm:px-2 ${focusClass} ${activeIndex === index ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300"}`}
              >
                <span className="flex items-center justify-between gap-1 text-[9px] font-semibold text-slate-500">
                  Visit {index + 1}
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                </span>
                <span className="whitespace-nowrap text-[13px] font-bold leading-tight tracking-tight">{shortDate(date)}</span>
                <span className="whitespace-nowrap text-[10px] text-slate-500 min-[851px]:text-[9px]">
                  {formatDate(date, { weekday: "short" })} · {time}
                </span>
              </button>
            ))}
          </div>
          {dates.length > 4 && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded && selected >= 4) setSelected(0);
                setExpanded(!expanded);
              }}
              className={`mx-auto mt-2 block rounded px-2 py-1 text-[11px] font-bold text-indigo-600 ${focusClass}`}
            >
              {expanded ? "Show fewer sessions ⌃" : `View all ${count} sessions ⌄`}
            </button>
          )}
          {activeDate && (
            <div aria-live="polite" className="mt-2 text-center text-xs">
              Visit {activeIndex + 1} · {fullDate(activeDate)} at {time}
            </div>
          )}
        </div>
      </fieldset>          
    </div>
  );
}
