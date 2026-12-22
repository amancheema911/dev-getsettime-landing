import Link from "next/link";
import { REGISTER_GOOGLE_URL, REGISTER_URL } from "@/lib/config";

const SCHEDULE_ROWS = [
  {
    id: "t-0930",
    time: "09:30 AM",
    patient: "Sarah Jenkins",
    initials: "SJ",
    reason: "Annual Checkup",
    mode: "In-Clinic",
    status: "checked_in",
    statusLabel: "Checked In",
  },
  {
    id: "t-1030",
    time: "10:30 AM",
    patient: "Christopher Moore",
    initials: "CM",
    reason: "Follow-up Visit",
    mode: "In-Clinic",
    status: "up_next",
    statusLabel: "Up Next · 10:30 AM",
  },
  {
    id: "t-1115",
    time: "11:15 AM",
    patient: "Available Slot",
    initials: "+",
    reason: "+ Quick Book",
    mode: "20 min",
    status: "open",
    statusLabel: "open",
  },
  {
    id: "t-1200",
    time: "12:00 PM",
    patient: "Elena Rostova",
    initials: "ER",
    reason: "Lab Review",
    mode: "Video Consult",
    status: "confirmed",
    statusLabel: "WhatsApp Confirmed",
  },
  {
    id: "t-1430",
    time: "02:30 PM",
    patient: "Available Slot",
    initials: "+",
    reason: "+ Quick Book",
    mode: "20 min",
    status: "pending",
    statusLabel: "pending",
  },
] as const;

const ACTIVE_ROW_ID = "t-1030";
const VISIT_MODE = "In-Clinic";
const UTILIZATION = { filled: 9, total: 11, percentage: 86 };

export default function DoctorsPreview() {
  return (
    <div className="relative z-20 min-w-0 rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 shadow-xl backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B5DFE] to-[#4338CA] text-sm font-bold tracking-tight text-white shadow-[0_8px_18px_-4px_rgba(91,93,254,0.45)]">
                MJ
                <span
                    title="Clinic Live"
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"
                />
                </div>
                <div className="min-w-0">
                <div className="text-sm font-medium leading-snug tracking-tight text-[#111827]">Dr. Michael Johnson · General Clinic</div>
                <div className="mt-0.5 flex items-center gap-2 text-[11.5px] font-medium text-slate-500">                    
                    <span>·</span>
                    <span>{VISIT_MODE} default</span>
                </div>
                </div>
            </div>

            <div className="grid w-full grid-cols-2 rounded-xl border border-slate-200/85 bg-slate-50/90 p-1 sm:inline-flex sm:w-auto">
                <div className="rounded-lg px-2.5 py-1 text-center text-xs font-semibold bg-white text-[#111827] shadow-2xs ring-1 ring-slate-200/70 sm:text-left">
                <span className="sm:hidden">Today</span>
                <span className="hidden sm:inline">Today, Dec 9</span>
                </div>
                <div className="rounded-lg px-2.5 py-1 text-center text-xs font-semibold text-slate-500 sm:text-left">
                <span className="sm:hidden">Tomorrow</span>
                <span className="hidden sm:inline">Tomorrow, Dec 10</span>
                </div>
            </div>
        </div>

        <div className="mt-4 space-y-2">
        {SCHEDULE_ROWS.map((row) => {
            const isActive = ACTIVE_ROW_ID === row.id;
            const isOpen = row.status === "open";

            return (
            <div
                key={row.id}
                className={`flex w-full flex-col gap-2 rounded-2xl border px-2.5 py-2.5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-2.5 sm:px-3 ${
                isActive
                    ? "border-[#5B5DFE]/35 bg-[#5B5DFE]/[0.06] shadow-[0_4px_14px_-4px_rgba(91,93,254,0.14)]"
                    : isOpen
                    ? "border-dashed border-slate-200/90 bg-slate-50/40"
                    : "border-slate-100 bg-white"
                }`}
            >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span
                        className={`w-14 shrink-0 text-[11.5px] font-bold tabular-nums sm:w-16 ${
                        isActive ? "text-[#5B5DFE]" : "text-slate-500"
                        }`}
                    >
                        {row.time}
                    </span>

                    <span
                        className={`hidden sm:block h-5 w-[2px] rounded-full ${
                        isActive
                            ? "bg-[#5B5DFE]"
                            : isOpen
                            ? "bg-slate-200"
                            : "bg-slate-200/80"
                        }`}
                    />

                    <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        isOpen
                            ? "border border-dashed border-slate-300 bg-white text-slate-400"
                            : isActive
                            ? "bg-[#5B5DFE] text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                    >
                        {isOpen ? (
                        <svg
                            className="h-3.5 w-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                        </svg>
                        ) : (
                        row.initials
                        )}
                    </div>

                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                        <span
                            className={`truncate text-[13px] font-bold ${
                            isOpen ? "text-slate-500" : "text-[#111827]"
                            }`}
                        >
                            {row.patient}
                        </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <span
                            className={`font-medium ${
                            isOpen
                                ? "text-[#5B5DFE] font-semibold"
                                : "text-slate-500"
                            }`}
                        >
                            {row.reason}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="truncate text-slate-400">
                            {row.mode}
                        </span>
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 pl-[4.125rem] sm:pl-0">
                {row.status === "checked_in" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 sm:text-xs">                       
                    <span>{row.statusLabel}</span>
                    </span>
                )}

                {row.status === "up_next" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#5B5DFE] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-2xs sm:text-xs">                    
                    <span className="sm:hidden">Up Next</span>
                    <span className="hidden sm:inline">{row.statusLabel}</span>
                    </span>
                )}

                {row.status === "open" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 sm:text-xs">
                    <span>Open</span>                    
                    </span>
                )}

                {row.status === "pending" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 sm:text-xs">
                    <span>Pending</span>                    
                    </span>
                )}

                {row.status === "confirmed" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 sm:text-xs">
                    <span className="sm:hidden">Confirmed</span>
                    <span className="hidden sm:inline">{row.statusLabel}</span>
                    </span>
                )}
                </div>
            </div>
            );
        })}
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                <span className="font-bold text-[#111827] tabular-nums">
                    {UTILIZATION.percentage}% Daily Utilisation
                </span>
                <span className="hidden sm:inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    Optimal Flow
                </span>
                </div>
                <span className="font-semibold text-slate-500 tabular-nums">
                {UTILIZATION.filled}/{UTILIZATION.total} slots filled
                </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                className="h-full rounded-full bg-gradient-to-r from-[#5B5DFE] via-[#567DFC] to-[#38BDF8]"
                style={{ width: `${UTILIZATION.percentage}%` }}
                />
            </div>
        </div>
    </div>            
  );
}
