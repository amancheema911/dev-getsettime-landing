"use client";

import ScreenGate from "./ScreenGate";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

const AVAILABILITY_TILES = [
  { service: "Haircut", booked: 12, total: 19 },
  { service: "Color", booked: 9, total: 15 },
  { service: "Hair Spa", booked: 8, total: 19 },
  { service: "Keratin", booked: 11, total: 16 },
];

const STYLIST_STATES = [
  { label: "Available", pill: "border-emerald-400/35 bg-emerald-400/15 text-emerald-200" },
  { label: "With client", pill: "border-[#7C4DFF]/50 bg-[#5B5DFE]/25 text-[#D8D5FF]" },
  { label: "Free at 2:00 PM", pill: "border-amber-300/40 bg-amber-300/15 text-amber-200" },
];

const STYLISTS = [
  { name: "Maya Ellison", role: "Haircut · Color" },
  { name: "Jordan Hale", role: "Hair Spa" },
];

const APPOINTMENTS = [
  { client: "Casey Nguyen", meta: "10:00 AM · Haircut · $45", service: "Haircut", status: "Confirmed", badge: "bg-emerald-400/15 text-emerald-200" },
  { client: "Robin Adeyemi", meta: "11:30 AM · Hair Spa · $80", service: "Hair Spa", status: "In chair", badge: "bg-[#5B5DFE]/30 text-[#D8D5FF]" },  
];

export default function SalonRealty() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [stylistStates, setStylistStates] = useState(() => STYLISTS.map((_, index) => index));
  const [heroFailed, setHeroFailed] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const totalBooked = AVAILABILITY_TILES.reduce((sum, tile) => sum + tile.booked, 0);
  const totalSlots = AVAILABILITY_TILES.reduce((sum, tile) => sum + tile.total, 0);
  const occupancy = Math.round((totalBooked / totalSlots) * 100);
  const appointments = activeService
    ? APPOINTMENTS.filter((appointment) => appointment.service === activeService)
    : APPOINTMENTS;

  function notify(message: string) {
    setToast({ id: Date.now(), message });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (       
    <div className="grid h-full grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6">
        <aside className="flex h-full flex-col justify-between rounded-[28px] border border-white/10 p-6 text-white shadow-xl [background-image:radial-gradient(circle_at_85%_0%,rgba(124,77,255,0.24),transparent_45%),linear-gradient(180deg,#1A1822_0%,#141318_100%)]">
            <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                        <div className="text-xs font-semibold tracking-[0.16em] text-white/55 uppercase">Dispatch</div>
                        <div className="mt-1 text-md font-medium tracking-tight text-white">Chair &amp; Queue</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C4DFF]/40 bg-[#5B5DFE]/20 px-3 py-1 text-[11px] font-semibold text-[#C9C4FF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                        Synced
                    </span>
                </div>

                <div className="mt-5">
                    <div className="mb-2.5 flex items-center justify-between text-xs text-white/60">
                        <span className="font-semibold tracking-[0.12em] uppercase">Stylist Assignment</span>                    
                    </div>
                    <div className="space-y-2.5">
                        {STYLISTS.map((stylist, index) => {
                        const state = STYLIST_STATES[stylistStates[index]];
                        return (
                            <span key={stylist.name} className="flex w-full items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left">
                            <div className="min-w-0">
                                <div className="truncate text-xs font-semibold text-white">{stylist.name}</div>
                                <div className="truncate text-[11px] text-white/55">{stylist.role}</div>
                            </div>
                            <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${state.pill}`}>
                                {state.label}
                            </span>
                            </span>
                        );
                        })}
                    </div>
                </div>

                <div className="mt-6">
                    <div className="mb-2.5 flex items-center justify-between text-xs text-white/60">
                        <span className="font-semibold tracking-[0.12em] uppercase">Sample Appointments</span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/85">
                        {appointments.length} active
                        </span>
                    </div>
                    <div className="space-y-2">
                        {appointments.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-4 text-center text-xs text-white/60">
                                No sample bookings for <strong className="text-white">{activeService}</strong>.
                            </div>
                        ) : (
                        appointments.map((appointment) => (
                            <div key={appointment.client} className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                            <div className="min-w-0">
                                <div className="truncate text-xs font-semibold text-white">{appointment.client}</div>
                                <div className="truncate text-[11px] text-white/55">{appointment.meta}</div>
                            </div>
                            <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${appointment.badge}`}>
                                {appointment.status}
                            </span>
                            </div>
                        ))
                        )}
                    </div>
                </div>
            </div>

            <div className="text-xs font-normal text-white/50">All displayed names, appointments and figures are fictional examples.</div>
        </aside>
        
        <ScreenGate minWidth={768}>
        <div className="group relative h-full min-h-[380px] overflow-hidden rounded-[28px] border border-[#141318]/12 bg-[#141318] shadow-xl">                
                <Image
                    src="/salon-bookings.webp"
                    alt="Stylist shaping a client's hair inside a sunlit editorial salon"
                    fill
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"                  
                />                

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#141318]/68 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-lg backdrop-blur-md">Smart Slots</div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141318]/92 via-[#141318]/55 to-transparent p-5 text-white">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <div className="text-xs font-medium tracking-[0.14em] text-white/70 uppercase">Today&apos;s Occupancy</div>
                            <div className="mt-0.5 text-3xl font-medium tracking-tight">{occupancy}%</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-semibold text-white">{totalBooked} / {totalSlots} slots booked</div>
                            <div className="text-xs font-normal text-white/65">Auto-balanced gaps</div>
                        </div>
                    </div>
                </div>
        </div>
        </ScreenGate>
    </div>    
  );
}
