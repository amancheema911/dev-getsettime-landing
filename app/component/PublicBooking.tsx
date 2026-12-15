"use client";

import { useState, type ReactNode } from "react";

/**
 * Static 4-step workflow displayed on the left column.
 * Each step highlights a stage of the unified booking card on the right.
 */
const BOOKING_STEPS: {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
}[] = [
  {
    number: "01",
    title: "Click on Booking Link",
    description:
      "Share your public link on your website, socials, and Google Business Profile.",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 17H7A5 5 0 0 1 7 7h2" />
        <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
        <line x1="8" x2="16" y1="12" y2="12" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Explore and Select Department",
    description:
      "Route visitors directly to the right team or service division.",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Then Select Service or Specialist",
    description:
      "Let clients pick the exact service duration and preferred specialist.",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Choose a Slot with Date and Time",
    description:
      "Real-time calendar availability with instant slot confirmation.",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h5" />
        <path d="M17.5 17.5 16 16.3V14" />
        <circle cx="16" cy="16" r="6" />
      </svg>
    ),
  },
];

const DAYS = [
  { day: "Mon", date: "25", active: false },
  { day: "Tue", date: "26", active: false },
  { day: "Wed", date: "27", active: false },
  { day: "Thu", date: "30", active: true },
  { day: "Fri", date: "31", active: false },
  { day: "Sat", date: "1", active: false },
  { day: "Sun", date: "2", active: false },
];

const TIME_SLOTS = [
  { time: "9:00 AM", active: false },
  { time: "9:30 AM", active: false },
  { time: "10:00 AM", active: false },
  { time: "10:30 AM", active: false },
  { time: "11:00 AM", active: false },
  { time: "11:30 AM", active: false },
  { time: "12:00 PM", active: true },
  { time: "12:30 PM", active: false },
  { time: "1:00 PM", active: false },
  { time: "1:30 PM", active: false },
  { time: "2:00 PM", active: false },
  { time: "2:30 PM", active: false },
  { time: "3:00 PM", active: false },
  { time: "3:30 PM", active: false },
  { time: "4:00 PM", active: false },
  { time: "4:30 PM", active: false },
];

const COMPONENT_SOURCE_SNIPPET = `<PublicBookingSection
  bookingUrl="book.yourbrand.com/schedule"
  department="Technical Consultation"
  service="Strategy & Discovery Call"
  specialist="Elena Vance"
  duration="30 min"
  highlightedDay="Thu 30"
  highlightedSlot="12:00 PM"
/>`;

export default function PublicBooking() {
  const [viewMode, setViewMode] = useState("preview");
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopySnippet = () => {
    setCopiedCode(true);
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(COMPONENT_SOURCE_SNIPPET).catch(() => {});
    }
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (        
    <div aria-label="Unified Public Booking Flow Illustration" className="select-none rounded-2xl border border-slate-200/90 bg-white px-4 py-6 shadow-xl">
        {/* 1. Top Header Bar: Public Booking URL Pill + Title */}
        <div className="border-b border-slate-100 pb-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#5B5DFE]/20 bg-[#5B5DFE]/[0.04] px-3 py-2">
                <div className="flex items-center gap-2 min-w-0">
                    <svg
                        className="h-3.5 w-3.5 shrink-0 text-[#5B5DFE]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                    </svg>
                    <span className="truncate text-xs font-semibold text-slate-800">
                        domain.com/yourbrandname
                    </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Link
                </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
                <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">Set your Scheduling</h2>
                    <p className="text-xs text-slate-500">Select when you&apos;d like to meet</p>
                </div>                    
            </div>
        </div>

        {/* 2. Compact Selection Summary Row: Department + Service & Specialist */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {/* Selected Department Pill Card */}
            <div className="rounded-2xl border border-slate-200/85 bg-slate-50/70 p-3">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1 text-[#5B5DFE]">
                    <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    >
                    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                    <path d="M10 6h4" />
                    <path d="M10 10h4" />
                    <path d="M10 14h4" />
                    <path d="M10 18h4" />
                    </svg>{" "}
                    Department
                </span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5B5DFE] text-white">
                    <svg
                    className="h-2.5 w-2.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    >
                    <path d="M20 6 9 17l-5-5" />
                    </svg>
                </span>
                </div>
                <div className="mt-1.5 truncate text-xs font-bold text-slate-900">
                Technical Consultation
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                6 specialists available
                </div>
            </div>

            {/* Selected Service & Specialist Pill Card */}
            <div className="rounded-2xl border border-slate-200/85 bg-slate-50/70 p-3">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1 text-[#7C4DFF]">
                    <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <polyline points="16 11 18 13 22 9" />
                    </svg>{" "}
                    Service &amp; Specialist
                </span>
                <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 shadow-2xs">
                    30 min
                </span>
                </div>
                <div className="mt-1.5 truncate text-xs font-bold text-slate-900">
                Strategy &amp; Discovery Call
                </div>
                <div className="mt-0.5 truncate text-[11px] text-slate-500">
                Elena Vance · Solutions Lead
                </div>
            </div>
        </div>

        {/* 3. PICK A DAY 7-Day Strip (Mon 25 to Sun 2, Thu 30 Highlighted) */}
        <div className="mt-5">
        <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#5B5DFE]/10 text-[#5B5DFE]">
            <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
            </svg>
            </span>
            PICK A DAY
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {DAYS.map((item) => (
            <div
                key={item.date}
                className={`flex flex-col items-center rounded-xl border py-2.5 ${
                item.active
                    ? "border-[#5B5DFE] bg-[#5B5DFE] text-white shadow-md shadow-[#5B5DFE]/25"
                    : "border-slate-200/90 bg-white text-slate-700"
                }`}
            >
                <span
                className={`text-[11px] font-medium ${
                    item.active ? "text-indigo-100" : "text-slate-400"
                }`}
                >
                {item.day}
                </span>
                <span className="mt-0.5 text-sm font-bold">
                {item.date}
                </span>
            </div>
            ))}
        </div>
        </div>

        {/* 4. AVAILABLE TIMES 4x4 Grid (12:00 PM Highlighted) */}
        <div className="mt-5">
        <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#5B5DFE]/10 text-[#5B5DFE]">
            <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
            </span>
            AVAILABLE TIMES
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((slot) => (
            <div
                key={slot.time}
                className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold ${
                slot.active
                    ? "border-[#5B5DFE] bg-[#5B5DFE] text-white shadow-md shadow-[#5B5DFE]/25"
                    : "border-slate-200/90 bg-white text-slate-700"
                }`}
            >
                {slot.time}
            </div>
            ))}
        </div>
        </div>            
    </div>           
  );
}
