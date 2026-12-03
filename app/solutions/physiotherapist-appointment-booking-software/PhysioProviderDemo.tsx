"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import ScreenGate from "@/app/component/ScreenGate";

type ServiceKey = "assessment" | "followup" | "backclass";

const SERVICES: Record<
  ServiceKey,
  {
    name: string;
    price: string;
    label: string;
    resource: string;
    meta: string;
  }
> = {
  assessment: {
    name: "Assessment",
    price: "$70.00",
    label: "The assessment, on the page",
    resource: "Plinth 2 + Dr. Maya Lin",
    meta: "45m · Plinth 2",
  },
  followup: {
    name: "Follow-up",
    price: "$48.00",
    label: "Follow-up visit, paid upfront",
    resource: "Plinth 1 + Dr. Maya Lin",
    meta: "30m · Plinth 1",
  },
  backclass: {
    name: "Back class",
    price: "$25.00",
    label: "Rehab gym floor spot reserved",
    resource: "Gym Floor + Dr. Maya Lin",
    meta: "Tue 5 PM",
  },
};

const TIME_SLOTS = ["8:30 AM", "11:00 AM", "4:00 PM"] as const;
const CLASS_MAX = 8;

export default function PhysioProviderDemo() {
  const [selectedService] = useState<ServiceKey>("assessment");
  const [selectedSlot] = useState<(typeof TIME_SLOTS)[number]>("4:00 PM");
  const [classSpotsBooked] = useState(6);
  const [classBooked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const service = SERVICES[selectedService];
  const paidSuffix = selectedService === "backclass" ? "Tue 5:00 PM" : selectedSlot;

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  return (
    <div className="physio-provider-demo relative mx-auto w-full max-w-xl select-none lg:max-w-none">      
      <div aria-hidden className="absolute right-2 bottom-4 -z-10 hidden h-72 w-72 rounded-3xl bg-gradient-to-br from-indigo-100/80 to-fuchsia-100/60 sm:block" />

      <div className="relative pt-6 pb-8 sm:px-4">
        <ScreenGate minWidth={640}>
        <div className="ppd-float-a relative z-30 mb-4 sm:absolute sm:top-0 sm:left-0 sm:mb-0">
          <div className="ppd-glass max-w-[235px] rounded-2xl p-3.5 sm:p-4">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Plinth & therapist sync
              </span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            </div>
            <div className="text-base leading-tight font-bold text-slate-900">Both free</div>
            <div className="mt-0.5 text-xs font-medium text-slate-500">{service.resource}</div>
          </div>
        </div>
        
        <div className="ppd-float-b relative z-30 mb-4 sm:absolute sm:-top-3 sm:right-0 sm:mb-0">
          <div className="ppd-glass max-w-[230px] rounded-2xl p-3.5 sm:p-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Booked online · 10:40 PM
              </span>
            </div>
            <div className="text-sm leading-tight font-bold text-slate-900 sm:text-base">10:40 PM</div>
            <div className="mt-0.5 text-xs text-slate-500">While the clinic was shut</div>
          </div>
        </div>
        </ScreenGate>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-4 border-white bg-slate-100 shadow-xl sm:mt-8 sm:mr-6 sm:ml-24 sm:aspect-[16/10]">
          <Image
            src="/physiotherapy-appointment.webp"
            alt="Physiotherapist treating a patient on a clinic plinth"
            fill
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 560px"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-30 mt-4 flex flex-col justify-between gap-4 sm:-mt-50 sm:ml-2 sm:flex-row sm:items-end">
          <div className="w-full rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_16px_36px_-6px_rgba(15,23,42,0.09)] sm:w-[310px] sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-xs font-bold tracking-tight text-indigo-700">BR</div>
                <div>
                  <div className="text-sm leading-none font-bold text-slate-900">Blu Rehab</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">Dr. Maya Lin · Clinic 1</div>
                </div>
              </div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600">Book online</span>
            </div>

            <div className="space-y-2">
              {(["assessment", "followup"] as const).map((key) => {
                const item = SERVICES[key];
                const selected = selectedService === key;
                return (
                  <span key={key} className={`flex w-full items-center justify-between rounded-2xl p-2.5 text-left transition-all ${ selected ? "border-2 border-indigo-600 bg-indigo-50/40" : "border border-slate-200/80 bg-white hover:border-indigo-300" }`}>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-900 sm:text-sm">{item.name}</span>
                        {selected ? <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" /> : null}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{item.meta}</div>
                    </div>
                    <div className="text-xs font-bold text-slate-900 sm:text-sm">{item.price}</div>
                  </span>
                );
              })}

              <div className={`flex items-center justify-between gap-2 rounded-2xl p-2.5 transition-all ${
                  selectedService === "backclass"
                    ? "border-2 border-indigo-600 bg-indigo-50/40"
                    : "border border-slate-200/80 bg-white hover:border-indigo-300"
                }`}
              >
                <div>
                  <div className="text-xs font-semibold text-slate-900 sm:text-sm">Back class</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Tue 5 PM · {classSpotsBooked} of {CLASS_MAX} spots
                  </div>
                </div>
                <span className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all active:scale-95 ${ classBooked ? "bg-emerald-600 hover:bg-emerald-700" : "bg-indigo-600 hover:bg-indigo-700" }`}>Book</span>
              </div>
            </div>

            <div className="mt-3.5 border-t border-slate-100 pt-3">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-400">Next free</span>
                <span className="font-semibold text-slate-700">{selectedSlot} · Plinth 2</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {TIME_SLOTS.map((slot) => {
                  const selected = slot === selectedSlot;
                  return (
                    <span key={slot} className={`rounded-full px-2 py-1.5 text-[11px] font-semibold transition-all ${ selected ? "border border-indigo-600 bg-indigo-600 text-white shadow-xs" : "border border-slate-200 text-slate-700 hover:border-indigo-300" }`}>
                      {slot}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="ppd-glass rounded-2xl p-4 sm:mb-2 sm:w-[225px]">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Paid class booking
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                <svg className="h-2.5 w-2.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified
              </span>
            </div>
            <div className="text-xl font-extrabold tracking-tight text-slate-900">{service.price}</div>
            <div className="mt-0.5 text-xs leading-snug text-slate-500">
              {service.label} · {paidSuffix}
            </div>
          </div>
        </div>
      </div>

      <div className={`pointer-events-none absolute right-3 bottom-3 z-40 transition-all duration-300 ${ toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0" }`}>
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-xl sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>{toast ?? "Action confirmed"}</span>
        </div>
      </div>
    </div>
  );
}
