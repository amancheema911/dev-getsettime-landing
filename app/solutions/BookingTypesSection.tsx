"use client";
import { useState, useRef, type ReactNode } from "react";
import Heading from "@/app/component/Heading";


type MeetingType = "one-time" | "one-to-one" | "group-class" | "recurring";
type MeetingPreset = {
  label: string;
  audience: string;
  detail: string;
  duration: string;
  location: string;
  rule: string;
  badge?: string;
  icon: MeetingType;
  card: string;
  activeCard: string;
  iconStyle: string;
  titleStyle: string;
  accent: string;
  backdrop: string;
  check: string;
};

const meetingPresets: Record<MeetingType, MeetingPreset> = {
  "one-time": {
    label: "One Time",
    audience: "1 Session - single client or group",
    detail: "To arrange a one-time appointment for a client or group",
    duration: "30 min",
    location: "Google Meet",
    rule: "10m buffer",
    badge: "Popular",
    icon: "one-time",
    card: "border-slate-200/80 bg-emerald-50/30 hover:border-emerald-200 hover:bg-emerald-50/65",
    activeCard: "border-emerald-200 bg-emerald-50/80 ring-2 ring-emerald-500/25 shadow-sm",
    iconStyle: "bg-emerald-100 text-emerald-700 ring-emerald-600/15",
    titleStyle: "text-emerald-800",
    accent: "from-emerald-400 via-teal-500 to-emerald-500",
    backdrop: "from-emerald-100/75 via-violet-50/70 to-amber-100/70",
    check: "bg-emerald-600",
  },
  "one-to-one": {
    label: "One-to-One",
    audience: "1 provider → 1 client",
    detail: "For appointments between one client and one provider, such as a treatment, lesson, or advisory session.",
    duration: "45 min",
    location: "Zoom",
    rule: "Private session",
    icon: "one-to-one",
    card: "border-slate-200/80 bg-blue-50/40 hover:border-blue-200 hover:bg-blue-50/75",
    activeCard: "border-blue-200 bg-blue-50/85 ring-2 ring-blue-500/25 shadow-sm",
    iconStyle: "bg-blue-100 text-blue-700 ring-blue-600/15",
    titleStyle: "text-blue-700",
    accent: "from-blue-400 via-indigo-500 to-blue-600",
    backdrop: "from-blue-100/80 via-indigo-50/70 to-sky-100/75",
    check: "bg-blue-600",
  },
  "group-class": {
    label: "Group / Class",
    audience: "1 provider → Multiple clients",
    detail: "For classes, workshops, and other sessions attended by multiple customers.",
    duration: "60 min",
    location: "Webinar Live",
    rule: "Up to 50 seats",
    icon: "group-class",
    card: "border-slate-200/80 bg-fuchsia-50/40 hover:border-fuchsia-200 hover:bg-fuchsia-50/75",
    activeCard: "border-fuchsia-200 bg-fuchsia-50/85 ring-2 ring-fuchsia-500/25 shadow-sm",
    iconStyle: "bg-fuchsia-100 text-fuchsia-700 ring-fuchsia-600/15",
    titleStyle: "text-fuchsia-700",
    accent: "from-fuchsia-400 via-purple-500 to-fuchsia-600",
    backdrop: "from-fuchsia-100/80 via-purple-50/70 to-pink-100/75",
    check: "bg-fuchsia-600",
  },
  recurring: {
    label: "Recurring",
    audience: "Repeating appointments",
    detail: "For regular lessons, ongoing sessions, and appointments that repeat over time.",
    duration: "45 min",
    location: "In person",
    rule: "Every week",
    icon: "recurring",
    card: "border-slate-200/80 bg-violet-50/40 hover:border-violet-200 hover:bg-violet-50/75",
    activeCard: "border-violet-200 bg-violet-50/85 ring-2 ring-violet-500/25 shadow-sm",
    iconStyle: "bg-violet-100 text-violet-700 ring-violet-600/15",
    titleStyle: "text-violet-700",
    accent: "from-violet-500 via-indigo-500 to-purple-600",
    backdrop: "from-violet-100/85 via-indigo-50/70 to-amber-100/75",
    check: "bg-violet-600",
  },
};

const meetingOrder = Object.keys(meetingPresets) as MeetingType[];

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: MeetingType | "arrow" | "calendar" | "check" | "clock" | "video" | "shield";
  className?: string;
}) {
  const paths: Record<typeof name, ReactNode> = {
    "one-time": (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M12 14v4M10 16h4" />
      </>
    ),
    "one-to-one": (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <path d="M3 20c.5-3.5 2.2-5 5-5s4.5 1.5 5 5M11 20c.5-3.5 2.2-5 5-5s4.5 1.5 5 5" />
      </>
    ),
    "group-class": (
      <>
        <path d="M18 21a8 8 0 0 0-16 0" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
      </>
    ),
    recurring: (
      <>
        <path d="M21 12a9 9 0 0 0-15.74-6.26L3 8M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 15.74 6.26L21 16M16 16h5v5" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    check: <path d="m5 12 5 5L20 7" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    video: (
      <>
        <path d="m16 10 5-3v10l-5-3" />
        <rect x="3" y="5" width="13" height="14" rx="2" />
      </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      {paths[name]}
    </svg>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
  focusable: false as const,
};

function BoltIcon() {
  return (
    <svg {...iconProps} className="h-6 w-6 sm:h-7 sm:w-7">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg {...iconProps} className="h-6 w-6 sm:h-7 sm:w-7">
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg {...iconProps} className="h-6 w-6 sm:h-7 sm:w-7">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

const benefits: { title: string; description: string; icon: ReactNode; iconWrap: string }[] = [
  {
    title: "Less Administration Workload",
    description: "Let customers choose an available time instead of arranging every appointment by phone or message.",
    icon: <BoltIcon />,
    iconWrap: "bg-violet-100 text-slate-800",
  },
  {
    title: "A More Organised Schedule",
    description: "Set service durations and availability so bookings fit your working day.",
    icon: <CalendarIcon />,
    iconWrap: "bg-emerald-100 text-slate-800",
  },
  {
    title: "A Clearer Customer Experience",
    description: "Help customers understand what they are booking and which appointment option to choose.",
    icon: <UsersIcon />,
    iconWrap: "bg-sky-100 text-slate-800",
  },
];

export default function BookingTypesSection() {

  const [selected, setSelected] = useState<MeetingType>("one-time");
  const showcaseRef = useRef<HTMLDivElement>(null);
  const preset = meetingPresets[selected];

  function selectMeetingType(type: MeetingType, scroll = false) {
    setSelected(type);
    if (scroll) showcaseRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="booking-types-heading">
      <div className="pointer-events-none absolute -left-28 top-8 h-80 w-80 rounded-full bg-indigo-100/80 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl" aria-hidden />

      <div className="relative mx-auto container grid grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Column */}
        <div className="relative">
          <Heading
            badge="Flexible booking options"
            title="Create Booking Options That Match Your Services"
            description="Set up individual appointments, group sessions, or recurring bookings to suit the services you offer. Define appointment durations."
          />                          

          <div className="mt-8 space-y-3.5">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${benefit.iconWrap}`}>
                  {benefit.icon}
                </span>
                <span className="min-w-0">
                  <h5 className="text-md font-semibold text-slate-900">{benefit.title}</h5>
                  <p>{benefit.description}</p>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="relative">
          <div ref={showcaseRef} className="relative">            
            <div className="relative overflow-hidden rounded-2xl bg-white/95 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.09),0_4px_16px_-2px_rgba(15,23,42,0.04),0_0_0_1px_rgba(15,23,42,0.05)] backdrop-blur-md">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
                <h2 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">Select meeting type</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Interactive
                </span>
              </div>

              <div className="space-y-3 p-4 sm:p-6" role="listbox" aria-label="Meeting types">
                {meetingOrder.map((type) => {
                  const item = meetingPresets[type];
                  const active = type === selected;

                  return (
                    <button
                      key={type}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => selectMeetingType(type)}
                      className={`group relative flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:p-4 ${
                        active ? item.activeCard : item.card
                      }`}
                    >
                      <span className="flex min-w-0 items-start gap-3.5">
                        <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ${item.iconStyle}`}>
                          <Icon name={item.icon} />
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className={`text-sm font-bold ${item.titleStyle}`}>{item.label}</span>
                            {item.badge ? (
                              <span className="rounded-md border border-emerald-200 bg-emerald-100/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-700 uppercase">
                                {item.badge}
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-1 block text-xs font-medium text-slate-700">{item.audience}</span>
                          <span className="mt-0.5 block text-xs text-slate-500">{item.detail}</span>
                        </span>
                      </span>
                      <span
                        className={`ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all ${
                          active ? `${item.check} text-white` : "border border-slate-300 bg-white text-transparent"
                        }`}
                      >
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 bg-slate-50/90 px-4 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-500">Preset:</span>
                  <div key={selected} className="animate-fade-in flex flex-wrap items-center gap-2">
                    <MetaPill icon={<Icon name="clock" className="h-3.5 w-3.5 text-slate-400" />} value={preset.duration} />
                    <MetaPill icon={<Icon name="video" className="h-3.5 w-3.5 text-emerald-500" />} value={preset.location} />
                    <MetaPill icon={<Icon name="shield" className="h-3.5 w-3.5 text-indigo-500" />} value={preset.rule} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>       
      </div>
    </section>
  );
}

function MetaPill({ icon, value }: { icon: ReactNode; value: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-medium text-slate-700 shadow-sm ring-1 ring-slate-200/80">
      {icon}
      {value}
    </span>
  );
}