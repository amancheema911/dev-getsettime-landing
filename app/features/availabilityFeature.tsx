import Heading from "../component/Heading";
import { type ReactNode, type SVGProps } from "react";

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

const CalendarCheck = createIcon(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18M9 16l2 2 4-4" />
  </>,
);
const CalendarX = createIcon(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18M10 15l4 4M14 15l-4 4" />
  </>,
);
const Clock = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);
const Copy = createIcon(
  <>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </>,
);
const Plus = createIcon(<path d="M12 5v14M5 12h14" />);
const Trash = createIcon(
  <>
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
  </>,
);
const Sliders = createIcon(
  <>
    <path d="M4 7h10m4 0h2M4 17h2m4 0h10" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="8" cy="17" r="2" />
  </>,
);
const Hourglass = createIcon(
  <>
    <path d="M5 4h14M5 20h14M7 4v3a5 5 0 0 0 5 5 5 5 0 0 0 5-5V4M7 20v-3a5 5 0 0 1 5-5 5 5 0 0 1 5 5v3" />
  </>,
);
const Bell = createIcon(
  <>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10 21a2 2 0 0 0 4 0" />
  </>,
);
const Calendar = createIcon(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </>,
);

type DaySchedule =
  | { day: string; enabled: false }
  | {
      day: string;
      enabled: true;
      highlight?: boolean;
      ranges: { start: string; end: string; removable?: boolean }[];
    };

const WEEKLY_HOURS: DaySchedule[] = [
  { day: "Sunday", enabled: false },
  {
    day: "Monday",
    enabled: true,
    highlight: true,
    ranges: [
      { start: "9:00am", end: "3:15pm" },
      { start: "5:00pm", end: "6:00pm", removable: true },
    ],
  },
  { day: "Tuesday", enabled: true, ranges: [{ start: "9:00am", end: "5:00pm" }] },
  { day: "Wednesday", enabled: true, ranges: [{ start: "9:00am", end: "5:00pm" }] },
  { day: "Thursday", enabled: true, ranges: [{ start: "9:00am", end: "5:00pm" }] },
  { day: "Friday", enabled: true, ranges: [{ start: "9:00am", end: "4:00pm" }] },
];

type FeatureIconName = "clock" | "calendar-x" | "sliders" | "calendar-check";

const FEATURE_ICONS: Record<FeatureIconName, typeof Clock> = {
  clock: Clock,
  "calendar-x": CalendarX,
  sliders: Sliders,
  "calendar-check": CalendarCheck,
};

const FEATURE_POINTS: {
  title: string;
  description: string;
  icon: FeatureIconName;
  iconWrap: string;
}[] = [
  {
    title: "Set Your Weekly Working Hours",
    description: "Create a regular schedule for each day, including split shifts, recurring  and breaks.",
    icon: "clock",
    iconWrap: "bg-violet-100 text-slate-800",
  },
  {
    title: "Adjust Hours for Specific Dates",
    description: "Change your availability for holidays, extended hours, or one-off appointments without overriding standard hours.",
    icon: "calendar-x",
    iconWrap: "bg-emerald-100 text-slate-800",
  },
  {
    title: "Choose How Much Notice You Need",
    description: "Set a minimum booking notice so you have enough time to prepare before an appointment.",
    icon: "sliders",
    iconWrap: "bg-sky-100 text-slate-800",
  },
  {
    title: "Manage How Far Ahead Customers Can Book",
    description: "Make the rules for how far into the future your calendar is open for appointments.",
    icon: "calendar-check",
    iconWrap: "bg-amber-100 text-slate-800",
  },
  {
    title: "Block Time When You’re Unavailable",
    description: "Keep personal commitments, breaks, and time away out of your bookable hours so your calendar stays accurate.",
    icon: "calendar-x",
    iconWrap: "bg-indigo-100 text-slate-800",
  },
];

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`inline-flex h-3.5 w-6 items-center rounded-full px-0.5 ${
        on ? "justify-end bg-indigo-600" : "bg-slate-200"
      }`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-white" />
    </span>
  );
}

function TimeChip({ value, soft = false }: { value: string; soft?: boolean }) {
  return (
    <span
      className={`rounded border border-slate-200 px-1.5 py-0.5 font-medium text-slate-700 sm:px-2 ${
        soft ? "bg-slate-50" : "bg-white"
      }`}
    >
      {value}
    </span>
  );
}

export default function AvailabilityFeature() {
  return (
    <section className="availability-stage relative overflow-hidden py-14 sm:py-20">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">          
          {/* Left column */}
          <div className="relative min-w-0">
            <div className="av-canvas relative overflow-hidden rounded-2xl border border-indigo-100/80 p-3 sm:overflow-visible sm:rounded-3xl sm:p-8 md:p-10 lg:p-12">
              <div className="pointer-events-none absolute inset-x-6 top-10 bottom-8 hidden rounded-2xl border border-white/80 bg-white/55 sm:inset-x-10 sm:top-12 sm:bottom-10 md:block" />

              <div className="relative mx-auto w-full max-w-[460px] pt-1 pb-2 sm:pt-7 sm:pb-9">
                <div className="av-float av-float-sm relative z-30 mb-3 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:absolute sm:-top-2 sm:right-0 sm:mb-0 sm:max-w-[min(100%,280px)] sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-2.5 md:-right-3 lg:-right-4">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white sm:h-7 sm:w-7">
                      <CalendarCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-900 sm:text-xs">Availability</span>
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      </div>
                      <div className="truncate text-[9px] font-medium text-slate-500 sm:text-[10px]">
                        Working Hours (EST) • 3 Calendars Synced
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-indigo-200/70 bg-indigo-50 px-1.5 py-0.5 text-[9px] font-semibold text-indigo-700 sm:px-2 sm:text-[10px]">
                    Default
                  </span>
                </div>

                <div className="av-float relative z-20 rounded-xl border border-slate-200/90 bg-white p-3 sm:rounded-2xl sm:p-4 md:p-5">
                  <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 sm:mb-3 sm:pb-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                      <span className="truncate text-[11px] font-bold text-slate-800 sm:text-xs">Weekly Hours</span>
                    </div>
                    <span className="hidden shrink-0 text-[10px] font-medium text-slate-400 min-[380px]:inline">
                      Recurring schedule
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[10px] sm:space-y-2 sm:text-[11px]">
                    {WEEKLY_HOURS.map((row) => {
                      if (!row.enabled) {
                        return (
                          <div
                            key={row.day}
                            className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg px-1 py-1 sm:px-1.5"
                          >
                            <div className="flex min-w-0 items-center gap-2 sm:w-24 sm:gap-2.5">
                              <Toggle on={false} />
                              <span className="font-medium text-slate-400">{row.day}</span>
                            </div>
                            <span className="text-slate-400">Unavailable</span>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={row.day}
                          className={`flex flex-col gap-1.5 rounded-xl px-1 py-1.5 min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between sm:px-1.5 ${
                            row.highlight
                              ? "border border-indigo-100/80 bg-indigo-50/40"
                              : "rounded-lg"
                          }`}
                        >
                          <div
                            className={`flex shrink-0 items-center gap-2 sm:w-24 sm:gap-2.5 ${
                              row.ranges.length > 1 ? "min-[420px]:pt-1" : ""
                            }`}
                          >
                            <Toggle on />
                            <span className="font-semibold text-slate-800">{row.day}</span>
                          </div>
                          <div
                            className={`min-w-0 flex-1 ${
                              row.ranges.length > 1
                                ? "space-y-1.5"
                                : "flex flex-wrap items-center justify-between gap-1.5"
                            }`}
                          >
                            {row.ranges.map((range) => (
                              <div
                                key={`${row.day}-${range.start}`}
                                className="flex flex-wrap items-center justify-between gap-1.5"
                              >
                                <div className="flex flex-wrap items-center gap-1">
                                  <TimeChip value={range.start} soft={!row.highlight} />
                                  <span className="text-slate-400">-</span>
                                  <TimeChip value={range.end} soft={!row.highlight} />
                                </div>
                                {range.removable ? (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-rose-200/80 bg-rose-50 text-rose-500">
                                    <Trash className="h-2.5 w-2.5" />
                                  </span>
                                ) : (
                                  <div className="hidden items-center gap-1.5 text-slate-400 min-[420px]:flex">
                                    <Plus className="h-3 w-3" />
                                    <Copy className="h-3 w-3" />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-30 mt-3 grid grid-cols-1 gap-2.5 sm:-top-2 sm:mt-1 sm:grid-cols-2 sm:gap-3 md:-mx-2 md:-top-3 lg:-mx-5">
                  <div className="av-float av-float-sm rounded-xl border border-slate-200/90 bg-white p-3 sm:rounded-2xl sm:p-3.5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600">
                          <CalendarX className="h-3 w-3" />
                        </span>
                        <span className="truncate text-[11px] font-bold text-slate-900">Date Exceptions</span>
                      </div>
                      <span className="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-amber-700 uppercase">
                        Override
                      </span>
                    </div>
                    <div className="space-y-1.5 text-[10px]">
                      <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-2 py-1">
                        <span className="font-semibold text-slate-700">Dec 24 – 26</span>
                        <span className="shrink-0 font-semibold text-rose-600">Closed</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-slate-100 bg-slate-50 px-2 py-1">
                        <span className="font-semibold text-slate-700">Jan 26</span>
                        <span className="font-semibold text-indigo-600">10:00am – 2:00pm</span>
                      </div>
                    </div>
                  </div>

                  <div className="av-float av-float-sm rounded-xl border border-slate-200/90 bg-white p-3 sm:rounded-2xl sm:p-3.5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-50 text-sky-600">
                          <Sliders className="h-3 w-3" />
                        </span>
                        <span className="truncate text-[11px] font-bold text-slate-900">Booking Rules</span>
                      </div>
                      <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
                        Active
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-[10px]">
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/80 bg-slate-50 px-2 py-1 font-medium text-slate-700">
                        <Hourglass className="h-2.5 w-2.5 text-sky-500" /> 15m Buffer
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/80 bg-slate-50 px-2 py-1 font-medium text-slate-700">
                        <Bell className="h-2.5 w-2.5 text-indigo-500" /> 4h Notice
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/80 bg-slate-50 px-2 py-1 font-medium text-slate-700">
                        <Calendar className="h-2.5 w-2.5 text-emerald-500" /> 30d Window
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="relative">
            <Heading
              badge="Availability"
              title="Show Available Times That Fit Your Working Day"
              description="Offer a slot to book based on working hours, breaks, and booking rules and keep your schedule manageable."
            />

            <div className="mt-7 space-y-3.5">
              {FEATURE_POINTS.map((point) => {
                const Icon = FEATURE_ICONS[point.icon];
                return (
                  <div key={point.title} className="relative z-[1] flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${point.iconWrap}`}>
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-md font-semibold text-slate-900">{point.title}</h5>
                      <p>{point.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>              
        </div>
      </div>
    </section>
  );
}
