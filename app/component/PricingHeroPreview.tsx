import Link from "next/link";
import { BASE_URL, REGISTER_GOOGLE_URL } from "@/lib/config";
import RegionalPrice from "./RegionalPrice";

export default function PricingHeroPreview() {
  return (    
    <div className="relative">
      <div className="relative rounded-2xl bg-gradient-to-br from-[#F4F3FF]/95 via-[#F7F9FC]/95 to-[#EFFBF7]/95 backdrop-blur-xl p-5 shadow-xl overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-indigo-400/15 blur-2xl"/>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 right-10 w-48 h-48 rounded-full bg-emerald-300/20 blur-2xl"/>

        <div className="relative z-10 mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Manage &amp; Scale Your Bookings
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Plans &amp; billing / Overview
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-indigo-100 text-[11px] font-semibold text-[#5B46F6] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Sync
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          <div className="sm:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#634BF9] via-[#5B46F6] to-[#4834D4] p-4 sm:p-5 text-white shadow-lg shadow-indigo-500/20">
              <svg
                aria-hidden="true"
                className="absolute right-3 top-4 w-20 h-20 text-white/15 pointer-events-none"
                viewBox="0 0 80 80"
                fill="none"
              >
                <rect
                  x="10"
                  y="16"
                  width="56"
                  height="50"
                  rx="10"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path d="M10 30H66" stroke="currentColor" strokeWidth="2.2" />
                <path
                  d="M24 10V22M52 10V22"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle
                  cx="58"
                  cy="58"
                  r="12"
                  fill="#5B46F6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M53.5 58L56.5 61L63 54.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="relative z-10">
                <div className="text-[11px] font-medium text-indigo-100/90 mb-0.5">
                  Active Plan Overview
                </div>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-base sm:text-lg font-bold tracking-tight">
                    Starter Plan
                  </span>
                  <svg
                    className="w-4 h-4 text-white shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <div className="text-[11px] text-indigo-100/90 mb-0.5">
                  Booking usage:
                </div>
                <div className="text-sm font-bold mb-2.5">
                  128 of 250 bookings
                </div>

                <div className="flex items-center gap-2.5 mb-1">
                  <div className="flex-1 h-2 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: "51%" }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-indigo-100">
                    51%
                  </span>
                </div>
                <div className="text-[10px] text-indigo-200/80 mb-3">
                  Monthly allowance resets automatically
                </div>

                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/35 bg-white/10 text-[11px] font-semibold text-white">
                  View invoices
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-[0_10px_30px_-5px_rgba(17,24,39,0.05),0_4px_12px_-2px_rgba(17,24,39,0.03)] flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-xs font-bold text-slate-900">
                    Calendar
                  </span>
                </div>
                <span className="p-1 rounded-lg text-slate-400">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-slate-500 w-14 shrink-0">
                    10:00 AM
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <div className="flex-1 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50/80 border border-emerald-100/80">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                      <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <svg
                          className="w-2.5 h-2.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      Confirmed
                    </span>
                    <div className="flex items-center gap-1">
                      <div className="flex -space-x-1.5">
                        <span className="w-4 h-4 rounded-full bg-amber-200 border border-white text-[8px] font-bold text-amber-800 flex items-center justify-center">
                          AK
                        </span>
                        <span className="w-4 h-4 rounded-full bg-indigo-200 border border-white text-[8px] font-bold text-indigo-800 flex items-center justify-center">
                          SR
                        </span>
                      </div>
                      <span className="w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <svg
                          className="w-2 h-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-slate-500 w-14 shrink-0">
                    11:30 AM
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                  <div className="flex-1 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-sky-50/80 border border-sky-100/80">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-700">
                      <span className="w-3.5 h-3.5 rounded-full bg-sky-500 text-white flex items-center justify-center">
                        <svg
                          className="w-2.5 h-2.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      Team Sync
                    </span>
                    <div className="flex items-center gap-1">
                      <div className="flex -space-x-1.5">
                        <span className="w-4 h-4 rounded-full bg-rose-200 border border-white text-[8px] font-bold text-rose-800 flex items-center justify-center">
                          PM
                        </span>
                        <span className="w-4 h-4 rounded-full bg-sky-200 border border-white text-[8px] font-bold text-sky-800 flex items-center justify-center">
                          JD
                        </span>
                      </div>
                      <span className="w-3.5 h-3.5 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                        <svg
                          className="w-2 h-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-slate-500 w-14 shrink-0">
                    12:30 PM
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <div className="flex-1 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-purple-50/80 border border-purple-100/80">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-700">
                      <span className="w-3.5 h-3.5 rounded-full bg-purple-500 text-white flex items-center justify-center">
                        <svg
                          className="w-2.5 h-2.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      Team Sync
                    </span>
                    <span className="w-4 h-4 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sm:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative flex-1 min-h-[215px] flex items-center justify-center select-none">
              <div className="animate-float-delayed absolute -top-1 left-10 z-10">
                <svg
                  className="w-9 h-9 drop-shadow-md"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <polygon points="20,4 34,12 20,20 6,12" fill="#C7D2FE" />
                  <polygon points="6,12 20,20 20,36 6,28" fill="#A5B4FC" />
                  <polygon points="34,12 20,20 20,36 34,28" fill="#818CF8" />
                </svg>
              </div>

              <div className="animate-float-slow absolute top-4 right-0 z-20 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-indigo-100 shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)] flex items-center justify-center">
                <div className="w-9 h-9 rounded-full border-2 border-[#5B46F6]/80 flex items-center justify-center relative">
                  <div className="w-0.5 h-2.5 bg-[#5B46F6] rounded-full origin-bottom -translate-y-1" />
                  <div className="w-2 h-0.5 bg-sky-400 rounded-full translate-x-0.5" />
                </div>
              </div>

              <div className="relative z-10 w-[168px] rounded-2xl bg-white/95 border border-indigo-100/90 shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)] overflow-hidden -rotate-3">
                <div className="h-7 bg-gradient-to-r from-[#6D54F8] to-[#5B46F6] px-3 flex items-center justify-between">
                  <span className="w-2 h-2 rounded-full bg-white/80" />
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>
                  <span className="w-2 h-2 rounded-full bg-white/80" />
                </div>
                <div className="p-3 grid grid-cols-4 gap-1.5 bg-gradient-to-b from-indigo-50/40 to-white">
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-indigo-100" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-[#5B46F6] shadow-2xs" />
                  <span className="h-4 rounded bg-emerald-300/80" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-sky-200/80" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-purple-400/80" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-indigo-200/70" />
                  <span className="h-4 rounded bg-slate-100" />
                  <span className="h-4 rounded bg-emerald-200/70" />
                </div>
              </div>

              <div className="animate-float-slow absolute left-0 top-12 z-20 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)]">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 text-white text-[10px] font-bold flex items-center justify-center shrink-0">NR</div>
                <div className="space-y-1">
                  <div className="text-xs">Booking Status</div>
                  <div className="text-xs font-semibold text-emerald-700">Confirmed</div>
                </div>
              </div>

              <div className="animate-float-delayed absolute right-0 bottom-7 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-indigo-50 shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)]">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-[#5B46F6] flex items-center justify-center">
                  <svg
                    className="w-2.5 h-2.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l2.5 2.5"
                    />
                  </svg>
                </span>
                <div className="space-y-1">
                  <div className="text-xs">Team Sync</div>
                </div>
              </div>

              <div className="absolute bottom-1 left-2 z-20 w-12 h-12 rounded-2xl bg-white/75 backdrop-blur-md border border-white shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)] flex items-center justify-center">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500 opacity-85 rotate-12" />
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-white shadow-[0_16px_36px_-8px_rgba(91,70,246,0.18),0_4px_12px_-2px_rgba(17,24,39,0.05)]">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <div className="text-[11px] font-semibold text-slate-600">Booking Velocity</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#5B46F6] tracking-tight">+42%</div>
                </div>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">↑ Growth</span>
              </div>

              <svg
                className="w-full h-12 overflow-visible"
                viewBox="0 0 180 48"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="velocityAreaGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="48"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#5B46F6" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="velocityLineGrad"
                    x1="0"
                    y1="24"
                    x2="180"
                    y2="6"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="65%" stopColor="#5B46F6" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 42 C 26 40, 38 26, 62 31 C 84 36, 102 18, 128 21 C 148 23, 162 12, 174 6 L 174 46 L 2 46 Z"
                  fill="url(#velocityAreaGrad)"
                />
                <path
                  d="M2 42 C 26 40, 38 26, 62 31 C 84 36, 102 18, 128 21 C 148 23, 162 12, 174 6"
                  stroke="url(#velocityLineGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M168 5.5 L175 5 L173.5 12"
                  stroke="#38BDF8"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>    
  );
}
