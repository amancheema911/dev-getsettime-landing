"use client";
import { useEffect, useState, type ReactNode, type SVGProps } from "react";
import Heading from "../component/Heading";

type ServiceId = "health-consultation" | "follow-up-review";
type ProviderId = "maya" | "liam" | "priya" | "noah";
type SchedulingMode = "team" | "collective" | "locations";
type ModeIconName = "users" | "shuffle" | "calendar" | "map-pin";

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
  icon: ModeIconName;
  iconWrap: string;
};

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

const UsersIcon = createIcon(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
);
const ShuffleIcon = createIcon(
  <>
    <path d="m16 3 4 4-4 4" />
    <path d="M20 7H4" />
    <path d="m8 21-4-4 4-4" />
    <path d="M4 17h16" />
  </>,
);
const CalendarIcon = createIcon(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </>,
);
const MapPinIcon = createIcon(
  <>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </>,
);

const MODE_ICONS: Record<ModeIconName, typeof UsersIcon> = {
  users: UsersIcon,
  shuffle: ShuffleIcon,
  calendar: CalendarIcon,
  "map-pin": MapPinIcon,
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

const serviceProviders: Record<ServiceId, readonly ProviderId[]> = {
  "health-consultation": ["maya", "priya", "noah"],
  "follow-up-review": ["liam", "priya", "maya"],
};

const availabilityByService: Record<ServiceId, Record<ProviderId, readonly string[]>> = {
  "health-consultation": {
    maya: ["8:30 am", "9:30 am", "11:00 am", "2:00 pm"],
    liam: ["9:00 am", "10:30 am", "1:00 pm"],
    priya: ["8:00 am", "10:00 am", "11:30 am", "3:30 pm"],
    noah: ["9:00 am", "12:00 pm", "4:00 pm"],
  },
  "follow-up-review": {
    maya: ["10:00 am", "11:30 am", "1:30 pm"],
    liam: ["8:30 am", "9:30 am", "10:00 am", "11:30 am"],
    priya: ["9:00 am", "12:30 pm", "2:30 pm"],
    noah: ["10:30 am", "1:00 pm", "3:00 pm"],
  },
};

const modes: Record<SchedulingMode, Mode> = {
  team: {
    label: "Explore team scheduling",
    badge: "Team Scheduling",
    location: "Downtown Clinic",
    helper: "Share one booking flow while each member keeps separate availability.",
    title: "Team scheduling",
    description: "Clients choose a specialist while each member keeps individual hours, services, and calendar availability.",
    icon: "users",
    iconWrap: "bg-violet-100 text-slate-800",
  },  
  collective: {
    label: "Collective scheduling",
    badge: "Collective Scheduling",
    location: "Panel Session",
    helper: "Find times when several team members are simultaneously free.",
    title: "Collective availability",
    description: "Offer only the times when every required provider is free for a joint appointment.",
    icon: "calendar",
    iconWrap: "bg-sky-100 text-slate-800",
  },
  locations: {
    label: "Multiple locations",
    badge: "Multiple Locations",
    location: "4 clinics & studios",
    helper: "Route bookings to the correct branch, room, or regional team.",
    title: "Multi-location routing",
    description: "Map services and providers to branches, rooms, capacities, and local hours from one workspace.",
    icon: "map-pin",
    iconWrap: "bg-amber-100 text-slate-800",
  },
};

const teamFeatures = [
  {
    title: "Let Customers Choose",
    description: "Allow customers to book with a preferred stylist, doctor, practitioner, or other team member.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-group preview-icon"><path d="M17 21v-1a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v1"/><path d="M19 10h1a2 2 0 0 1 2 2v1"/><path d="M5 10H4a2 2 0 0 0-2 2v1"/><circle cx="12" cy="11" r="3"/><circle cx="18" cy="4" r="2"/><circle cx="6" cy="4" r="2"/></svg>,
    iconWrap: "bg-violet-100 text-slate-800",
  },
  {
    title: "Manage Individual Staff Schedules",
    description: "Give each team member their own working hours, services, and calendar.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-users preview-icon"><path d="M5.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255"/><circle cx="13" cy="15" r="3"/><path d="M17 22a4 4 0 0 0-8 0"/><path d="M22 22a4 4 0 0 0-1.76-3.314 1 1 0 0 1-.14-1.543 3 3 0 0 0-.6-4.741"/></svg>,
    iconWrap: "bg-sky-100 text-slate-800",
  },
  {
    title: "Coordinate Appointments That Need Multiple Providers",
    description: "Show appointment times when all required team members are available.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-check preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/></svg>,
    iconWrap: "bg-amber-100 text-slate-800",
  },
  {
    title: "Organise Services Across Locations",
    description: "Connect services and providers to the relevant branch so customers can book at the right location.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>,
    iconWrap: "bg-indigo-100 text-slate-800",
  }
]

export default function TeamsServices() {
  const [serviceId, setServiceId] = useState<ServiceId>("health-consultation");
  const [providerId, setProviderId] = useState<ProviderId>("maya");
  const [modeId] = useState<SchedulingMode>("team");
  const [providerSlideKey, setProviderSlideKey] = useState(0);

  const service = services.find((item) => item.id === serviceId) ?? services[0];
  const availableProviders = serviceProviders[serviceId]
    .map((id) => providers.find((item) => item.id === id))
    .filter((item): item is Provider => Boolean(item));
  const provider =
    availableProviders.find((item) => item.id === providerId) ?? availableProviders[0] ?? providers[0];
  const availableTimes = availabilityByService[serviceId][provider.id] ?? [];
  const timeSlot = availableTimes[0] ?? "";
  const mode = modes[modeId];

  useEffect(() => {
    const id = window.setInterval(() => {
      const providerIds = serviceProviders[serviceId];
      const providerIndex = providerIds.indexOf(providerId);

      if (providerIndex >= 0 && providerIndex < providerIds.length - 1) {
        setProviderId(providerIds[providerIndex + 1]);
        setProviderSlideKey((key) => key + 1);
        return;
      }

      const serviceIndex = services.findIndex((item) => item.id === serviceId);
      const nextService = services[(serviceIndex + 1) % services.length];
      const nextProviderId = serviceProviders[nextService.id][0];

      setServiceId(nextService.id);
      setProviderId(nextProviderId);
      setProviderSlideKey((key) => key + 1);
    }, 2400);

    return () => window.clearInterval(id);
  }, [serviceId, providerId]);

  return (
    <section className="relative w-full overflow-hidden bg-white py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 z-0 w-full bg-gradient-to-br from-transparent via-indigo-400/20 to-transparent" />

      <div className="relative z-[1] container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="w-full lg:col-span-6">
            <Heading
              badge="Team Scheduling"
              title="Make It Easier to Book the Right Service Provider"
              description="Organise bookings around your team’s services and availability. Allow customers to choose their preferred provider, or define general booking rules for scheduling appointments."
            />

            <div className="mt-4 space-y-4">
              {teamFeatures.map((item) => {                
                return (
                  <div key={item.title} className="flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${item.iconWrap}`}>
                      <span className="h-6 w-6 sm:h-7 sm:w-7">{item.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-md font-semibold text-slate-900">{item.title}</h5>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-100/90 bg-white shadow-xl">
                <div className="p-5 sm:p-7">
                  <div className="mb-5 border-b border-slate-100 pb-4">
                    <h2 className="text-base font-semibold tracking-tight text-[#11131A] sm:text-lg">Book a Session</h2>
                    <p className="mt-1 text-xs text-slate-400">{mode.helper}</p>
                  </div>

                  <div className="relative space-y-6">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-3 bottom-5 left-[7px] w-px bg-gradient-to-b from-violet-400 via-violet-200 to-slate-200"
                    />

                    <BookingStep title="Select a service" aside="Auto preview">
                      <div className="space-y-2" aria-label="Available services">
                        {services.map((item) => {
                          const selected = item.id === serviceId;
                          return (
                            <div
                              key={item.id}
                              aria-current={selected ? "true" : undefined}
                              className={`flex w-full items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-center transition-all duration-500 ${
                                selected
                                  ? "border-[#D8CEFF] bg-[#F3EFFF]/85 shadow-sm"
                                  : "border-slate-200/90 bg-white"
                              }`}
                            >
                              <span className="text-xs font-medium text-[#11131A] sm:text-sm">{item.title}</span>
                              <span className="font-light text-slate-300" aria-hidden>
                                |
                              </span>
                              <span
                                className={`text-xs font-medium sm:text-sm ${selected ? "text-[#6D4AFF]" : "text-slate-600"}`}
                              >
                                {item.duration}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </BookingStep>

                    <BookingStep title="Choose your provider" aside={provider.name}>
                      <div className="overflow-hidden rounded-xl border border-slate-200/85 bg-slate-50/50 p-3">
                        <div
                          key={`providers-${serviceId}-${providerSlideKey}`}
                          className="animate-slide-in-right flex flex-wrap items-center gap-2.5 sm:gap-3.5"
                          aria-label="Available providers"
                        >
                          {availableProviders.map((item) => {
                            const selected = item.id === provider.id;
                            return (
                              <div
                                key={item.id}
                                title={`${item.name} — ${item.role}`}
                                aria-current={selected ? "true" : undefined}
                                className={`relative rounded-full p-0.5 transition-all duration-500 ${
                                  selected
                                    ? "scale-105 bg-[#F3EFFF] shadow-sm ring-2 ring-[#6D4AFF]"
                                    : "opacity-85 ring-1 ring-slate-200"
                                }`}
                              >
                                <span
                                  className={`grid h-10 w-10 place-items-center rounded-full text-xs font-bold sm:h-11 sm:w-11 ${item.avatarClass}`}
                                >
                                  {item.initials}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <div
                          key={`provider-meta-${provider.id}-${providerSlideKey}`}
                          className="animate-fade-in mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-600"
                        >
                          <span>{provider.role}</span>
                          <span className="shrink-0 font-medium text-emerald-600">● {provider.badge}</span>
                        </div>
                      </div>
                    </BookingStep>

                    <BookingStep title="Available times" aside={`${availableTimes.length} open`}>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Available times">
                        {availableTimes.map((slot) => (
                          <div
                            key={slot}
                            className="rounded-xl border border-slate-200/90 bg-white px-2.5 py-2 text-center text-xs font-medium text-slate-600"
                          >
                            {slot}
                          </div>
                        ))}
                      </div>
                    </BookingStep>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs leading-relaxed text-slate-600" role="status" aria-live="polite">
                      Ready:{" "}
                      <strong className="font-semibold text-[#11131A]">
                        {service.title} ({service.duration}) with {provider.name} at {timeSlot}
                      </strong>
                    </div>
                    <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_25px_-5px_rgba(109,74,255,0.25)] transition hover:bg-[#5B38F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/50 focus-visible:ring-offset-1 active:scale-[0.99]">
                      Continue
                    </span>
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
