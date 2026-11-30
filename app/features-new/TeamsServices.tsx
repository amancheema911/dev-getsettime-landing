"use client";
import { useState, type ReactNode } from "react";
import Heading from "../component/Heading";
import { CheckListItem } from "../component/CheckList";

type ServiceId = "health-consultation" | "follow-up-review";
type ProviderId = "maya" | "liam" | "priya" | "noah";
type SchedulingMode = "team" | "round-robin" | "collective" | "locations";

type Service = {
  id: ServiceId;
  title: string;
  duration: string;
};

type Provider = {
  id: ProviderId;
  name: string;
  initials: string;
  role: string;
  badge: string;
  avatarClass: string;
};

type Mode = {
  label: string;
  badge: string;
  location: string;
  helper: string;
  title: string;
  description: string;
};

const services: readonly Service[] = [
  { id: "health-consultation", title: "Health Consultation", duration: "60 mins" },
  { id: "follow-up-review", title: "Follow-up Care Review", duration: "30 mins" },
];

const providers: readonly Provider[] = [
  {
    id: "maya",
    name: "Dr. Maya Lin",
    initials: "ML",
    role: "General & Preventive Care • Clinic A",
    badge: "Available today",
    avatarClass: "bg-violet-100 text-violet-700",
  },
  {
    id: "liam",
    name: "Liam Carter",
    initials: "LC",
    role: "Sports & Mobility Specialist • Clinic B",
    badge: "2 slots open",
    avatarClass: "bg-teal-100 text-teal-700",
  },
  {
    id: "priya",
    name: "Dr. Priya Nair",
    initials: "PN",
    role: "Internal Medicine • Westside Hub",
    badge: "Morning slots",
    avatarClass: "bg-amber-100 text-amber-700",
  },
  {
    id: "noah",
    name: "Noah Bennett",
    initials: "NB",
    role: "Wellness & Nutrition • North Studio",
    badge: "Fastest booking",
    avatarClass: "bg-pink-100 text-pink-700",
  },
];

const timeSlots = ["8:30 am", "9:30 am", "10:00 am", "11:30 am"] as const;

const modes: Record<SchedulingMode, Mode> = {
  team: {
    label: "Explore team scheduling",
    badge: "Team Scheduling",
    location: "Downtown Clinic",
    helper: "Share one booking flow while each member keeps separate availability.",
    title: "Team scheduling active in preview",
    description:
      "Clients choose a specific specialist while every team member keeps individual working hours, services, and calendar availability.",
  },
  "round-robin": {
    label: "Round robin",
    badge: "Round Robin",
    location: "Auto-assigned",
    helper: "Distribute incoming sessions evenly across available team members.",
    title: "Round-robin distribution enabled",
    description:
      "The next eligible provider with an open slot receives the booking, helping the team maintain a balanced workload.",
  },
  collective: {
    label: "Collective scheduling",
    badge: "Collective Scheduling",
    location: "Panel Session",
    helper: "Find times when several team members are simultaneously free.",
    title: "Collective availability mode",
    description:
      "The booking page offers only the times when every required provider is available for a joint appointment.",
  },
  locations: {
    label: "Multiple locations",
    badge: "Multiple Locations",
    location: "4 clinics & studios",
    helper: "Route bookings to the correct branch, room, or regional team.",
    title: "Multi-location routing previewed",
    description:
      "Map services and providers to specific branches, rooms, capacities, and local working hours from one workspace.",
  },
};

export default function TeamsServices() {
  const [serviceId, setServiceId] = useState<ServiceId>("health-consultation");
  const [providerId, setProviderId] = useState<ProviderId>("maya");
  const [timeSlot, setTimeSlot] = useState<(typeof timeSlots)[number]>("9:30 am");
  const [modeId, setModeId] = useState<SchedulingMode>("team");
  const [showAllServices, setShowAllServices] = useState(false);

  const service = services.find((item) => item.id === serviceId) ?? services[0];
  const provider = providers.find((item) => item.id === providerId) ?? providers[0];
  const mode = modes[modeId];

  function resetDemo() {
    setServiceId("health-consultation");
    setProviderId("maya");
    setTimeSlot("9:30 am");
    setModeId("team");
    setShowAllServices(false);
  }

  function updateSelection(callback: () => void) {
    callback();
  }

  return (
    <section className="relative w-full overflow-hidden bg-white py-14 sm:py-20">
      <div className="absolute w-full inset-0 bg-gradient-to-br from-transparent via-indigo-400/20 to-transparent pointer-events-none"></div>

      <div className="mx-auto container px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">         
          {/* Left Column */}
          <div className="w-full lg:col-span-6">            
              <Heading
                badge="Team Scheduling"
                title="Teams, services & locations"
                description="Share one booking flow while each member keeps separate availability, service assignments, and locations."
              /> 

              <ul className="mt-7 space-y-3.5">
                {Object.values(modes).map((item) => (
                  <CheckListItem key={item.title} as="li">
                    <strong className="font-semibold text-slate-900">
                      {item.title}:
                    </strong>{" "}
                    {item.description}
                  </CheckListItem>
                ))}
              </ul>                        
          </div>
          
          {/* Right Column */}
          <div className="w-full lg:col-span-6">
            <div className="relative">             
              <div className="overflow-hidden rounded-2xl border border-slate-100/90 bg-white shadow-xl">
                <div className="p-5 sm:p-7">
                  <div className="mb-5 border-b border-slate-100 pb-4">
                    <h2 className="text-base font-semibold tracking-tight text-[#11131A] sm:text-lg">Book a Session</h2>
                    <p className="mt-1 text-xs text-slate-400">{mode.helper}</p>
                  </div>

                  <div className="relative space-y-6">
                    <div aria-hidden className="pointer-events-none absolute top-3 bottom-5 left-[7px] w-px bg-gradient-to-b from-violet-400 via-violet-200 to-slate-200"/>

                    <BookingStep title="Select a service" aside="Click to switch">
                      <div className="space-y-2" role="radiogroup" aria-label="Select a service">
                        {services.map((item) => {
                          const selected = item.id === serviceId;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => updateSelection(() => setServiceId(item.id))}
                              className={`flex w-full items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/40 ${
                                selected
                                  ? "border-[#D8CEFF] bg-[#F3EFFF]/85 shadow-sm"
                                  : "border-slate-200/90 bg-white hover:border-[#D8CEFF] hover:bg-[#F3EFFF]/35"
                              }`}
                            >
                              <span className="text-xs font-medium text-[#11131A] sm:text-sm">{item.title}</span>
                              <span className="font-light text-slate-300" aria-hidden>|</span>
                              <span className={`text-xs font-medium sm:text-sm ${selected ? "text-[#6D4AFF]" : "text-slate-600"}`}>
                                {item.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </BookingStep>

                    <BookingStep title="Choose your provider" aside={provider.name}>
                      <div className="rounded-xl border border-slate-200/85 bg-slate-50/50 p-3">
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5" role="radiogroup" aria-label="Choose your provider">
                          {providers.map((item) => {
                            const selected = item.id === providerId;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                aria-label={item.name}
                                title={`${item.name} — ${item.role}`}
                                onClick={() => updateSelection(() => setProviderId(item.id))}
                                className={`relative rounded-full p-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/50 ${
                                  selected
                                    ? "scale-105 bg-[#F3EFFF] ring-2 ring-[#6D4AFF] shadow-sm"
                                    : "opacity-85 ring-1 ring-slate-200 hover:opacity-100 hover:ring-[#6D4AFF]/60"
                                }`}
                              >
                                <span className={`grid h-10 w-10 place-items-center rounded-full text-xs font-bold sm:h-11 sm:w-11 ${item.avatarClass}`}>
                                  {item.initials}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-600">
                          <span>{provider.role}</span>
                          <span className="shrink-0 font-medium text-emerald-600">● {provider.badge}</span>
                        </div>
                      </div>
                    </BookingStep>

                    <BookingStep title="Pick a time" aside={`${timeSlot} selected`}>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Pick a time">
                        {timeSlots.map((slot) => {
                          const selected = slot === timeSlot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => updateSelection(() => setTimeSlot(slot))}
                              className={`rounded-xl border px-2.5 py-2 text-center text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/40 ${
                                selected
                                  ? "border-[#D8CEFF] bg-[#F3EFFF] font-semibold text-[#6D4AFF] shadow-sm"
                                  : "border-slate-200/90 bg-white text-slate-600 hover:border-[#D8CEFF] hover:text-[#11131A]"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </BookingStep>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs leading-relaxed text-slate-600" role="status" aria-live="polite">
                      Ready: 
                      <strong className="font-semibold text-[#11131A]">
                        {service.title} ({service.duration}) with {provider.name} at {timeSlot}
                      </strong>
                    </div>
                    <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_25px_-5px_rgba(109,74,255,0.25)] transition hover:bg-[#5B38F5] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/50 focus-visible:ring-offset-1">Continue</span>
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

function BookingStep({
  title,
  aside,
  children,
}: {
  title: string;
  aside: string;
  children: ReactNode;
}) {
  return (
    <div className="relative pl-7">
      <span aria-hidden className="absolute top-1 left-0 h-3.5 w-3.5 rounded-full bg-[#6D4AFF] ring-4 ring-[#F3EFFF]" />
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#11131A] sm:text-sm">{title}</span>
        <span className="text-right text-[11px] font-medium text-slate-400">{aside}</span>
      </div>
      {children}
    </div>
  );
}
