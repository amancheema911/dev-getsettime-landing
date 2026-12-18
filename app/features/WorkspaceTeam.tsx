"use client";
import Heading from "@/app/component/Heading";
import { type ReactNode, type SVGProps, } from "react";
import { LOGIN_URL } from "@/lib/config";
import Button from "../component/ui/button/Button";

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

const ShieldCheck = createIcon(
  <>
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
    <path d="m9 12 2 2 4-4" />
  </>,
);

const Lock = createIcon(
  <>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </>,
);

const Unlock = createIcon(
  <>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 7.5-2" />
  </>,
);

const Clock = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);
const Settings2 = createIcon(
  <>
    <path d="M4 7h10m4 0h2M4 17h2m4 0h10" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="8" cy="17" r="2" />
  </>,
);
type MemberRole = "Admin" | "Provider";

type WorkspaceMember = {
  id: string;
  name: string;
  role: MemberRole;
  title: string;
  duration: string;
  initials: string;
  avatarGradient: string;
  active: boolean;
  templateLocked: boolean;
  services: string[];
};

type Workspace = {
  id: "cuts_curls";
  name: string;
  plan: string;
  slug: string;
  accent: string;
  badgeBg: string;
  logoText: string;
  activeBookingsCount: number;
  members: WorkspaceMember[];
};

const INITIAL_WORKSPACE: Workspace = {
    id: 'cuts_curls',
    name: 'Velvet & Shears Studio',
    plan: 'Enterprise',
    slug: 'cal.team/velvet-shears',
    accent: 'from-indigo-600 to-violet-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    logoText: 'VS',
    activeBookingsCount: 48,
    members: [
      {
        id: 'janet',
        name: 'Janet Williams',
        role: 'Admin',
        title: 'Senior Stylist',
        duration: '40m',
        initials: 'JT',
        avatarGradient: 'from-amber-200 via-orange-200 to-rose-200 text-amber-950',
        active: true,
        templateLocked: true,
        services: ['Full glam makeup', 'Cosplay', 'Wedding look']
      },
      {
        id: 'john',
        name: 'John Spencer',
        role: 'Provider',
        title: 'Master Barber',
        duration: '20m',
        initials: 'JD',
        avatarGradient: 'from-sky-200 via-indigo-200 to-violet-200 text-indigo-950',
        active: true,
        templateLocked: false,
        services: ["Men's touchup", 'Eye Glam', 'Skin Tone treatment']
      }
    ],
};

const WORKSPACE_FEATURES: {
  title: string;
  description: string;
  icon: ReactNode;
  iconWrap: string;
}[] = [
  {
    title: "Control Access With Team Roles",
    description: "Assign owner, admin, and member roles to manage who can access different parts of your workspace.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check preview-icon"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>,
    iconWrap: "bg-violet-100 text-slate-800",
  },
  {
    title: "Share Appointment Templates",
    description: "Create standard appointment templates and assign them to relevant team members.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-arrow-right preview-icon"><path d="M16 2v3"/><path d="m18 21 3-3h-6"/><path d="M21 12.34V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35"/><path d="m21 18-3-3"/><path d="M3 9h18"/><path d="M8 2v3"/></svg>,
    iconWrap: "bg-emerald-100 text-slate-800",
  },
  {
    title: "Organise Your Team in Workspaces",
    description: "Keep team administration and shared booking settings together in a dedicated workspace.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-group preview-icon"><path d="M17 21v-1a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v1"/><path d="M19 10h1a2 2 0 0 1 2 2v1"/><path d="M5 10H4a2 2 0 0 0-2 2v1"/><circle cx="12" cy="11" r="3"/><circle cx="18" cy="4" r="2"/><circle cx="6" cy="4" r="2"/></svg>,
    iconWrap: "bg-emerald-100 text-slate-800",
  },
];

export default function WorkspaceTeam() {
  return (    
    <section className="relative overflow-hidden py-14 sm:py-20">   
        <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">        
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Left Column */}
                <div className="relative lg:col-span-6">                   
                    <div className="relative">
                        {/* Stacked depth background card effect */}
                        <div aria-hidden="true" className="mx-4 -mb-1 h-3 rounded-t-2xl border-x border-t border-slate-200/70 bg-white/60" />

                        <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_32px_-8px_rgba(15,23,42,0.07)]">
                            {/* App Top Bar: Workspace Identity & Live Mode Pill */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-5">
                                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1.5 text-left shadow-2xs">
                                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${INITIAL_WORKSPACE.accent} text-sm font-bold tracking-tight text-white shadow-xs`} >
                                        {INITIAL_WORKSPACE.logoText}
                                    </span>
                                    <div className="pr-1">
                                        <span className="text-sm sm:text-sm font-semibold text-slate-900 tracking-tight">
                                            {INITIAL_WORKSPACE.name}
                                        </span>
                                        <div className="text-sm text-slate-500 leading-none mt-0.5">
                                        {INITIAL_WORKSPACE.slug}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Header Context Bar */}
                            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 bg-white">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-semibold text-slate-900">
                                            {INITIAL_WORKSPACE.name}
                                        </h3>
                                        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-sm font-medium ${INITIAL_WORKSPACE.badgeBg}`}>
                                            {INITIAL_WORKSPACE.plan}
                                        </span>
                                    </div>
                                    <div className="text-sm text-slate-500 mt-0.5">Book a member directly · Central managed rules active</div>
                                </div>

                                <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span>
                                    {
                                        INITIAL_WORKSPACE.members.filter((m) => m.active)
                                        .length
                                    }
                                    /{INITIAL_WORKSPACE.members.length} Accepting
                                    </span>
                                </div>
                            </div>

                            {/* Interactive Member Cards Grid */}
                            <div className="p-4 sm:p-5 bg-slate-50/40">
                                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                    {INITIAL_WORKSPACE.members.map((member) => (
                                    <div key={member.id} className={`group relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-200 ${
                                        member.active
                                            ? 'border-slate-200/90 bg-white shadow-2xs hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-950/[0.03]'
                                            : 'border-slate-200/70 bg-slate-50/90 opacity-85'
                                        }`}
                                    >
                                        <div>
                                            {/* Top Row: Avatar, Name, Duration & Interactive Role Pill */}
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${member.avatarGradient} text-sm font-bold ring-2 ring-white shadow-xs`}>
                                                        {member.initials}
                                                        <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                                                            member.active
                                                            ? 'bg-emerald-500'
                                                            : 'bg-amber-400'
                                                        }`}
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <h4 className="text-sm font-semibold text-slate-900 leading-tight">{member.name}</h4>
                                                        </div>
                                                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                                                            <Clock className="h-3 w-3 text-slate-400" />
                                                            <span>{member.duration}</span>
                                                            <span>·</span>
                                                            <span className="truncate max-w-[85px]">
                                                                {member.title}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Clickable Role Badge (Demonstrating RBAC) */}
                                                <span
                                                className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-sm font-semibold transition-colors ${
                                                    member.role === 'Admin'
                                                    ? 'border-violet-200 bg-violet-50 text-violet-700'
                                                    : member.role === 'Provider'
                                                    ? 'border-slate-200 bg-slate-100/80 text-slate-600 hover:bg-slate-200/70'
                                                    : ''
                                                }`}
                                                >
                                                {member.role}
                                                </span>
                                            </div>

                                            {/* Services / Managed Event Template Section */}
                                            <div className="mt-3.5 border-t border-slate-100 pt-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                        Services
                                                    </span>

                                                    {/* Interactive Field-Level Lock Indicator */}
                                                    <span
                                                        aria-label={
                                                        member.templateLocked
                                                            ? 'Managed template locked by admin'
                                                            : 'Member can edit services'
                                                        }
                                                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-sm font-medium transition-colors ${
                                                        member.templateLocked
                                                            ? 'bg-amber-50 text-amber-700 border border-amber-200/70 hover:bg-amber-100/70'
                                                            : 'bg-slate-100 text-slate-600 border border-slate-200/70 hover:bg-slate-200/60'
                                                        }`}
                                                    >
                                                        {member.templateLocked ? (
                                                        <>
                                                            <Lock className="h-2.5 w-2.5" />
                                                            <span>Locked</span>
                                                        </>
                                                        ) : (
                                                        <>
                                                            <Unlock className="h-2.5 w-2.5" />
                                                            <span>Editable</span>
                                                        </>
                                                        )}
                                                    </span>
                                                </div>

                                                {true ? (
                                                    <ul className="mt-2 space-y-1">
                                                        {member.services.map((service) => (
                                                        <li
                                                            key={service}
                                                            className="flex items-center justify-between text-sm text-slate-600"
                                                        >
                                                            <span className="truncate">{service}</span>
                                                            {member.templateLocked && (
                                                            <span className="text-sm text-slate-400">
                                                                Synced
                                                            </span>
                                                            )}
                                                        </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                <div className="mt-2 space-y-1.5 rounded-lg bg-slate-50 p-2 border border-slate-100 text-xs">
                                                    <div className="flex items-center justify-between text-slate-600">
                                                        <span>Duration & Buffer</span>
                                                        <span className="font-medium text-slate-900">
                                                            {member.templateLocked
                                                            ? 'Admin Locked'
                                                            : 'Custom'}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between text-slate-600">
                                                        <span>Pricing & Labels</span>
                                                        <span className="font-medium text-slate-900">
                                                            {member.templateLocked
                                                            ? 'Admin Locked'
                                                            : 'Custom'}
                                                        </span>
                                                    </div>
                                                </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Bottom Interactive Control Bar: Live Booking Status Toggle */}
                                        <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5">
                                            <span className="text-sm font-medium text-slate-500">
                                                {member.active
                                                ? 'Accepting bookings'
                                                : 'New bookings paused'}
                                            </span>

                                            <span className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                                                member.active ? 'bg-indigo-600' : 'bg-slate-300'
                                                }`}
                                            >
                                                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                                                    member.active
                                                    ? 'translate-x-4'
                                                    : 'translate-x-0'
                                                }`}
                                                />
                                            </span>
                                        </div>
                                    </div>
                                    ))}
                                </div>

                                {/* Interactive Prompt Hint Strip */}
                                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100/80 bg-indigo-50/50 px-3.5 py-2 text-sm text-indigo-900/80">
                                    <span className="flex items-center gap-1.5 font-medium">
                                    <Settings2 className="h-3.5 w-3.5 text-indigo-600" />
                                    Interactive preview: toggle locks, roles, or pause bookings
                                    </span>                                    
                                </div>
                            </div>

                            {/* Subtle Clean Footer Attribution */}
                            <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-2.5 text-sm text-slate-400">
                                <span className="flex items-center gap-1.5">
                                    <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                                    SOC2 Type II · Role-Based Access Control
                                </span>                                
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-6 lg:pl-6">
                    <Heading
                        badge="administration"
                        title="Keep Your Workspaces & team administration Consistent"
                        description="Manage scheduling centrally while giving team members the access they need."
                    />                

                    <div className="my-5 space-y-3.5">
                        {WORKSPACE_FEATURES.map((feature) => {
                            return (
                              <div key={feature.title} className="relative z-[1] flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${feature.iconWrap}`}>
                                  <span className="h-6 w-6 sm:h-7 sm:w-7">{feature.icon}</span>
                                </div>
                                <div className="min-w-0">
                                  <h5 className="text-md font-semibold text-slate-900">{feature.title}</h5>
                                  <p>{feature.description}</p>
                                </div>
                              </div>
                            );
                        })}
                    </div>

                    {/* Primary & Secondary Action Area */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Button buttonLink={`${LOGIN_URL}`} buttonText="Explore teams &amp; workspaces" tone="primary" />
                        <p>Instant setup · Zero per-workspace fees</p>
                    </div>
                </div>
            </div>
        </div>
    </section>    
  );
}