import type { Metadata } from "next";
import Image from "next/image";
import { BASE_URL, APP_NAME, contactInfo, REGISTER_URL } from "@/lib/config";
import SigngoogleButton from "@/app/component/ui/button/SigngoogleButton";
import Link from "next/link";
import { FaqSection } from "@/app/component/FaqSection";
import Card from "@/app/component/Card";
import Heading from "@/app/component/Heading";
import { CheckListItem } from "@/app/component/CheckList";
import SolutionCtaSection from "@/app/component/SolutionCtaSection";
import { dentistCtaTrustBadges } from "@/lib/cta-section-data";
import ScreenGate from "@/app/component/ScreenGate";
import Button from "@/app/component/ui/button/Button";

const pageUrl = `${BASE_URL}/solutions/dentist-appointment-scheduling-software`;

export const metadata: Metadata = {
    title: `Dental Clinic Appointment Booking Software | ${APP_NAME}`,
    description: `Let patients book dental appointments online with GetSetTime. Organise dentist availability and keep your clinic’s appointment schedule in one place. Get started today.`,
    keywords: [ "dental appointment booking software", "best dental clinic management software", "dentist software", "scheduling software for dentists", "software for dental clinic management", "software for dental clinic", "dental practice management software", "dental appointment app"],
    alternates: {
      canonical: `${pageUrl}`,
    },
    openGraph: {
      title: `Dental Clinic Appointment Booking Software | ${APP_NAME}`,
      description: `Let patients book dental appointments online with GetSetTime. Organise dentist availability and keep your clinic’s appointment schedule in one place. Get started today.`,
      url: `${pageUrl}`,
      type: "website",
      siteName: `${APP_NAME}`,
      locale: "en",
      images: [
        {
          url: `${BASE_URL}${contactInfo.DEFAULT_IMAGE}`,
          width: 1200,
          height: 630,
          alt: `dental appointment booking software`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Dental Clinic Appointment Booking Software | ${APP_NAME}`,
      description: `Let patients book dental appointments online with GetSetTime. Organise dentist availability and keep your clinic’s appointment schedule in one place. Get started today.`,
      images: [`${BASE_URL}${contactInfo.DEFAULT_IMAGE}`],
    },
};

export default function DentistAppointmentSchedulingSoftware() {

const faqItems = [
    {
        title: "What is an appointment booking system for a dental clinic?",
        content: `It's software that lets patients schedule, reschedule, or cancel dental appointments online — while keeping your clinic's calendar updated automatically without any manual effort from your staff.`,
    },
    {
        title: "What is the real purpose of a booking system?",
        content: `It makes booking appointments convenient for patients. It also frees the front desk team and doctor from hours of routine tasks like answering calls, recording appointments, and manually resolving double bookings.`,
    },
    {
        title: "Why should dental clinics have an online booking system?",
        content: `The key reason why dental clinics need a booking system is to keep the clinic reachable 24/7 for online booking. After that, no missed calls mean no business loss, automated reminders reduce no-shows, and managing scheduling tasks without interruptions.`,
    },
    {
        title: "What leading booking systems do dentists use in India?",
        content: `Based on clinic size, budget, and requirements of WhatsApp reminders or multi-location support, tools like GetSetTime, PappyJoe, Dentee, and Zoho Bookings are popular among the dental community in India.`,
    },
    {
        title: "What is meant by the best booking software for a dental clinic?",
        content: `The best software fits your actual workflow — easy for patients to use, simple for staff to manage, with reminder automation, calendar sync, and fair pricing that makes sense for your practice.`,
    },
    {
        title: "What are the disadvantages of online booking systems?",
        content: `Like any tool, it takes a short setup period and a small learning curve. Once configured, though, most clinics find it runs on its own with very little daily involvement.`,
    },
];

const features = [
    {
    title: "Online Appointment Booking",
    description: "Patients can book their own sessions through a simple, personalized online link—any time of day, without needing to call. And on any other day.",
    icon: <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M7 10H17M7 14H12M7 3V5M17 3V5M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z" stroke="#4f39f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>,
    },
    {
    title: "Automated Scheduling",
    description: "You set your availability; the system handles the rest. Patients find an empty slot, book; then it fills your calendar automatically—nothing to manage manually for you.",
    icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4f39f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-check2-icon lucide-calendar-check-2"><path d="M8 2v4"/><path d="M16 2v4"/><path d="M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M3 10h18"/><path d="m16 20 2 2 4-4"/></svg>,
    },
    {
    title: "Patient Reminders",
    description: "The hard side of manual handling is sending reminders to patients before each appointment. The booking system does it automatically and reduces missed sessions without any extra work; allow it to send when needed.",
    icon: <svg fill="#4f39f6" version="1.1" id="Capa_1" width="40px" height="40px" viewBox="0 0 59.504 59.504"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <g> <path d="M29.752,56.701c-3.608,0-6.652-2.463-7.538-5.797H9.033C4.053,50.904,0,46.852,0,41.871c0-3.575,2.117-6.819,5.394-8.264 C6.988,32.764,14,27.448,14,24.215v-8.072c0-7.355,5.983-13.34,13.339-13.34h4.826c7.354,0,13.339,5.984,13.339,13.34v8.072 c0,3.232,7.013,8.549,8.667,9.42c3.216,1.416,5.333,4.66,5.333,8.236c0,4.979-4.053,9.033-9.033,9.033H37.29 C36.404,54.238,33.359,56.701,29.752,56.701z M27.339,6.803c-5.149,0-9.339,4.189-9.339,9.34v8.072 c0,6.559-10.883,13.004-10.993,13.053C5.181,38.072,4,39.879,4,41.871c0,2.775,2.258,5.033,5.033,5.033h14.921 c1.104,0,2,0.896,2,2c0,2.094,1.704,3.797,3.798,3.797c2.094,0,3.798-1.703,3.798-3.797c0-1.104,0.896-2,2-2h14.921 c2.775,0,5.033-2.258,5.033-5.033c0-1.991-1.182-3.799-3.007-4.604c-0.111-0.048-10.993-6.494-10.993-13.052v-8.072 c0-5.15-4.189-9.34-9.339-9.34L27.339,6.803L27.339,6.803z"></path> </g> <g> <path d="M38.015,18.983c-1.104,0-2-0.896-2-2c0-2.619-2.131-4.75-4.75-4.75c-1.104,0-2-0.896-2-2c0-1.105,0.896-2,2-2 c4.825,0,8.75,3.924,8.75,8.75C40.015,18.087,39.119,18.983,38.015,18.983z"></path> </g> </g> </g> </g></svg>,
    },
    {
    title: "Patient Records Management",
    description: "Patient history and records help you make them feel better. The software lets you keep everything you need in one organized place: patient contact details, treatment history, appointment notes, and the next booking schedule.",
    icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4f39f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-library-icon lucide-square-library"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7v10"/><path d="M11 7v10"/><path d="m15 7 2 10"/></svg>,
    },
];

const growthRoadmap = [
    {
        title: "Quick Account Setup",
        detail: "Create your account, enter your clinic details, and set your working hours. The system automatically generates your booking page. There is nothing to install and no technical configuration needed.",
        iconWrap: "bg-violet-100 text-slate-800",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden>
                <path d="M12 5v14M5 12h14" />
            </svg>
        ),
    },
    {
        title: "Automation With the Setup Completion",
        detail: "Only with your preferences, reminders, confirmations, and calendar updates all work automatically. The system follows only the rules you set up—no manual inputs after that.",
        iconWrap: "bg-emerald-100 text-slate-800",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden>
                <path d="M21 12a9 9 0 1 1-6.2-8.6" />
                <path d="M21 3v6h-6" />
            </svg>
        ),
    },
    {
        title: "Minimal Training Needed",
        detail: "The interface is built to be straightforward for clinical staff, not software teams. Most users are comfortable with the full feature set within a day or two of regular use.",
        iconWrap: "bg-sky-100 text-slate-800",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden>
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
        ),
    },
];
  
return (
    <>    
    {/* HERO SECTION */}
    <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="absolute inset-0 hidden sm:block">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/3 -translate-y-1/2 w-80 h-80 bg-indigo-600/30 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center xl:grid-cols-2 gap-10">
                {/* Left column - Content */}
                <div className="space-y-6">
                    <Heading
                        badge="Expand Your Practise"
                        title="Let Dentist Scheduling Software"
                        highlightText="Manage Your Appointments."
                        description="GetSetTime helps dentists automate bookings, reduce no-shows, and free up front-desk time — so your team can focus on patients, not phone calls."
                        headingTag="h1"
                        titleClassName="text-[26px] sm:text-[30px] md:text-[30px] lg:text-[30px] xl:text-[40px] leading-[1.2] font-black text-neutral-900 capitalize"
                    />

                    <div className="flex gap-2 max-[425px]:flex-col flex-row flex-wrap">
                        <SigngoogleButton signupSource="dentist-appointment-scheduling-software" />
                        <Button buttonLink={`${REGISTER_URL}`} buttonText="Get Started for Free" ariaLabel="Get Started for Free" source="dentist-appointment-scheduling-software" tone="dark" />
                    </div>
                    
                    <ScreenGate minWidth={768}>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-neutral-100 bg-white p-3 drop-shadow-sm space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 3v3m8-3v3M4 9h16M6 5h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" />
                                    </svg>
                                </span>
                                <div>
                                    <div className="text-sm font-bold text-neutral-900">24/7 Online Booking</div>
                                </div>
                            </div>
                            <div className="text-sm text-neutral-500">Patients book a dental visit without calling the clinic</div>
                        </div>

                        <div className="rounded-2xl border border-neutral-100 bg-white p-3 drop-shadow-sm space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </span>
                                <div>
                                    <div className="text-sm font-bold text-neutral-900">3 hrs Time Saved</div>
                                </div>
                            </div>
                            <div className="text-sm text-neutral-500">Daily admin time back for your team</div>
                        </div>

                        <div className="rounded-2xl border border-neutral-100 bg-white p-3 drop-shadow-sm space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" />
                                    </svg>
                                </span>
                                <div>
                                    <div className="text-sm font-bold text-neutral-900">WhatsApp reminders</div>
                                </div>
                            </div>
                            <div className="text-sm text-neutral-500">Fewer missed visits, with no extra front-desk work</div>
                        </div>
                    </div>
                    </ScreenGate>
                </div>

                {/* Right column - Interactive Demo */}
                <div className="relative space-y-4 animate-fade-in-scale">
                    <ScreenGate minWidth={768}>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {/* Left Clinical Card */}
                        <div className="group relative h-[185px] sm:h-[200px] overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-100 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]">
                            <img
                            src="/dentist-clinic-1.avif"
                            alt="Modern dental operatory chair session"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/10 to-transparent"
                            />
                            {/* Frosted Glass Overlay Badge (Bottom-Left) */}
                            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/85 px-3 py-1.5 text-xs font-bold text-[#0F172A] shadow-sm backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span>Chair 01 • Session</span>
                            </div>
                        </div>

                        {/* Right Clinical Card */}
                        <div className="group relative h-[185px] sm:h-[200px] overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-100 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]">
                            <img
                            src="/dentist-clinic-2.avif"
                            alt="Dentist consulting patient in clinic"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20"/>                    
                            {/* Digital Charting Synced Pill (Bottom-Right) */}
                            <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/80 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur-md">
                            <span>Digital Charting Synced</span>
                            </div>
                        </div>
                    </div>
                    </ScreenGate>

                    <div className="relative">
                        <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white drop-shadow-xl">
                            <div className="relative bg-gradient-to-br from-white via-indigo-50/30 to-white p-3 sm:p-4">
                                {/* Decorative dotted backdrop */}
                                <div className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(99,102,241,0.12)_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden />
                                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-400/10 blur-3xl" aria-hidden />

                                <ScreenGate minWidth={640}>
                                {/* KPI strip */}
                                <div className="relative mb-4 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:grid-cols-3 sm:gap-2.5">
                                    {[
                                        { label: "Appointments", value: "12", trend: "+4%", accent: "text-indigo-600", iconBg: "bg-indigo-600", bg: "from-indigo-50 to-white", ring: "ring-indigo-100", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
                                        { label: "Confirmed", value: "7", trend: "+2%", accent: "text-emerald-600", iconBg: "bg-emerald-600", bg: "from-emerald-50 to-white", ring: "ring-emerald-100", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
                                        { label: "New patients", value: "4", trend: "+3%", accent: "text-violet-600", iconBg: "bg-violet-600", bg: "from-violet-50 to-white", ring: "ring-violet-100", icon: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" },
                                    ].map((kpi) => (
                                        <div key={kpi.label} className={`group rounded-xl border border-neutral-100 bg-gradient-to-br ${kpi.bg} p-2.5 drop-shadow-sm ring-1 ${kpi.ring} transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-md sm:p-3`}>
                                            <div className="flex items-center justify-between">
                                                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.iconBg} text-white drop-shadow-sm sm:h-9 sm:w-9`}>
                                                    <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d={kpi.icon} /></svg>
                                                </span>
                                                <span className="inline-flex items-center gap-0.5 text-sm font-bold text-emerald-600">
                                                    <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
                                                    {kpi.trend}
                                                </span>
                                            </div>
                                            <div className="mt-1.5 text-sm tracking-wide text-neutral-500">{kpi.label}</div>
                                            <div className={`text-lg font-bold tabular-nums sm:text-xl ${kpi.accent}`}>{kpi.value}</div>
                                        </div>
                                    ))}
                                </div>
                                </ScreenGate>

                                <div className="relative grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                                    <div className="space-y-3 rounded-xl md:border border-neutral-100 md:bg-white md:p-4 md:drop-shadow-sm">
                                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-neutral-500">
                                            <svg className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            Upcoming
                                        </div>
                                        <div className="space-y-2.5">
                                            {[
                                                ["10:00 AM", "Dental Checkup", "Ryan Walker"],
                                                ["11:30 AM", "Dental Cleaning", "Anthony Collins"],
                                            ].map(([time, service, patient]) => (
                                            <div key={time} className="flex flex-wrap items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-2.5 sm:flex-nowrap sm:gap-3">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                                                    {patient.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="truncate text-sm font-semibold text-neutral-900">{service}</div>
                                                    <div className="truncate text-sm text-neutral-500">{patient}</div>
                                                </div>
                                                <span className="ml-auto shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-600 border border-emerald-200">{time}</span>
                                            </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3 rounded-xl md:border border-neutral-100 md:bg-white md:p-4 md:drop-shadow-sm">
                                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-neutral-500">
                                            <svg className="h-4 w-4 text-indigo-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            Clinic Staff
                                        </div>
                                        <div className="space-y-2.5">
                                            {[
                                                ["Dr. David Harris", "Dental Specialist", "Available"],
                                                ["Dr. Gabriel Robinson", "Dental Expert", "Busy"],
                                            ].map(([name, role, status]) => (
                                                <div key={name} className="flex flex-wrap items-center gap-2.5 rounded-xl border border-neutral-100 bg-neutral-50 p-2.5 sm:flex-nowrap sm:gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                                                        {name.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="truncate text-sm font-semibold text-neutral-900">{name}</div>
                                                        <div className="truncate text-sm text-neutral-500">{role}</div>
                                                    </div>
                                                    <span
                                                        className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs border ${
                                                        status === "Available"
                                                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                                                            : "bg-amber-50 text-amber-600 border-amber-200"
                                                        }`}
                                                    >
                                                        {status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>                               
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* FEATURES SECTION */}
    <section className="relative pb-14 sm:py-20 bg-gradient-to-b from-white to-indigo-50 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Heading
              badge="Features"
              title="Everything a Dentist Needs to Run a Tighter Schedule"
              description="From first booking to follow-up reminder, GetSetTime is one of the most complete appointment systems that integrates with your scheduling workflow and handles it all automatically, so your staff doesn't have to."
              wrapperClassName="text-center max-w-4xl mx-auto mb-8 space-y-3"
            />
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {features.map((feature) => (
                <Card key={feature.title} title={feature.title} description={feature.description} icon={feature.icon} />
                ))}
            </div>
        </div>
    </section>

    {/* Does it matter for Dentists SECTION */}
    <section className="bg-[#f5f7ff] py-16 relative overflow-hidden">        
        <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10">
                {/* Left column - Content */}
                <div className="space-y-3">
                    <Heading
                      badge="Does it matter for Dentists?"
                      title="Managing the Dental Clinic Expertly, Focus on Practice"                      
                      description="Now, managing phone calls and booking appointments manually is more expensive than using scheduling software for a dental clinic. Software like GetSetTime does so much more than you expect - from saving time to how your clinic runs from the ground up in day-to-day."
                    />

                    <div className="mt-6 relative">
                        {[
                        "Saving time that is spent on manual scheduling and phone calls every day.",
                        "Automatic reminders reduce no-shows, and slots become available when patients reschedule or cancel their bookings.",
                        "Smooth workflow, no manual intervention, no double-booking, no conflicts for waiting",
                        "Effortless booking -minimum contact details, one-click service, and slot selection. Confirm. Done.",
                        ].map((step) => (
                            <CheckListItem key={step} text={step} />
                        ))}
                    </div>
                </div>
                {/* Right column - Interactive Demo */}                
                <div className="w-full">
                    <div className="rounded-2xl bg-white/80 p-4 shadow-xl backdrop-blur-xl">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                            <div className="flex flex-col gap-4 md:col-span-7">
                                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card">
                                    <div className="flex items-center gap-3">
                                        <div className="relative shrink-0">
                                            <Image
                                            src="/dentist-profile.webp"
                                            alt="Dental Clinic Profile"
                                            className="relative min-h-14 min-w-14 rounded-full border-4 border-white object-cover drop-shadow-md"
                                            width={50}
                                            height={50}
                                            priority={true}
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            />                                        
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1">
                                                <h2 className="text-sm font-bold text-slate-900">Dr. Mia Taylor</h2>
                                                <svg className="h-4 w-4 text-[#5B5DFE]" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <div className="text-xs font-medium text-slate-500">Dental Specialist &bull; 8+ years</div>
                                        </div>
                                    </div>
                                </div>

                                <div id="widget-booking" className="flex flex-1 flex-col justify-between">
                                    <div className="space-y-2">
                                        <div className="mb-2.5 text-xs font-medium text-slate-400">Dental Clinic Services</div>
                                        <div className="flex flex-wrap gap-2" id="service-pills">
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#5B5DFE] transition-all hover:border-indigo-200 hover:bg-indigo-100/70">Dental Checkup</span>
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#5B5DFE] transition-all hover:border-indigo-200 hover:bg-indigo-100/70">Dental Cleaning</span>
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#5B5DFE] transition-all hover:border-indigo-200 hover:bg-indigo-100/70">Dental Filling</span>
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#5B5DFE] transition-all hover:border-indigo-200 hover:bg-indigo-100/70">Dental Extraction</span>
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#5B5DFE] transition-all hover:border-indigo-200 hover:bg-indigo-100/70">Dental Implant</span>
                                        </div>
                                        <ScreenGate minWidth={768}>
                                        <div className="font-bold text-neutral-900">Availability</div>
                                        <div className="grid grid-cols-3 gap-2">
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">09:00</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">09:30</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">10:00</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">10:30</span>
                                            <span className="cursor-not-allowed rounded-xl border border-red-200/90 bg-red-50/80 py-2.5 text-xs font-bold text-center text-red-500 line-through">11:00</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">11:30</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">12:00</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">12:30</span>
                                            <span className="rounded-lg border px-2 py-2 text-xs text-center transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-md border-emerald-200 bg-emerald-50 text-emerald-700">1:00</span>
                                        </div>
                                        </ScreenGate>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2.5">
                                        <div className="truncate text-xs font-semibold text-slate-700">
                                        Selected: <span className="font-bold text-slate-900">Dental Cleaning at 09:30</span>
                                        </div>
                                        <span className="shrink-0 rounded-lg bg-[#5B5DFE] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition-all hover:bg-[#4A4CEE] active:scale-95">Confirm</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 md:col-span-5">
                                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card">
                                    <div className="flex flex-wrap items-center justify-between">
                                        <div className="text-sm text-slate-700">Appointments growing</div>
                                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">+38%</span>
                                    </div>
                                    <div className="mt-5 flex h-24 items-end justify-between gap-2 px-1">
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">24</span>
                                            <div className="chart-bar-inner h-[42%] w-full rounded-t-md bg-[#5B5DFE]/55 transition-colors group-hover:bg-[#5B5DFE]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">36</span>
                                            <div className="chart-bar-inner h-[62%] w-full rounded-t-md bg-[#5B5DFE]/75 transition-colors group-hover:bg-[#5B5DFE]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">31</span>
                                            <div className="chart-bar-inner h-[52%] w-full rounded-t-md bg-[#5B5DFE]/65 transition-colors group-hover:bg-[#5B5DFE]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">52</span>
                                            <div className="chart-bar-inner h-[92%] w-full rounded-t-md bg-[#5B5DFE]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">45</span>
                                            <div className="chart-bar-inner h-[78%] w-full rounded-t-md bg-[#38BDF8]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">39</span>
                                            <div className="chart-bar-inner h-[64%] w-full rounded-t-md bg-[#10B981]"></div>
                                        </div>
                                        <div className="group relative flex h-full flex-1 flex-col justify-end">
                                            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">54</span>
                                            <div className="chart-bar-inner h-[96%] w-full rounded-t-md bg-[#5B5DFE]"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="widget-box relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5B5DFE] to-[#7C4DFF] p-4 text-white shadow-[0_14px_30px_-10px_rgba(91,93,254,0.5)]">                                        
                                    <div className="relative flex items-center justify-between">
                                        <span className="text-xs uppercase text-indigo-100">Upcoming Appointment</span>                                            
                                    </div>
                                    <div className="relative mt-2.5 text-sm font-bold text-white">Emma Wilson &middot; 11:00 AM</div>
                                    <div className="relative mt-0.5 text-xs font-medium text-indigo-100">Dental Checkup</div>
                                </div>
                                
                                <ScreenGate minWidth={640}>
                                <div className="grid grid-cols-2 items-center md:grid-cols-1 gap-2">
                                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/75 p-4">
                                        <div className="flex flex-wrap items-center justify-between">
                                            <div className="font-medium text-neutral-500">
                                                Patient Rating
                                            </div>
                                            <span className="text-xs font-bold text-emerald-600">+0.2</span>
                                        </div>
                                        <div className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">4.9/5</div>                                        
                                    </div>

                                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/75 p-4">
                                        <div className="flex flex-col justify-between">
                                            <div className="font-medium text-neutral-500">Reminders Sent</div>
                                            <span className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">126</span>
                                        </div>                                    
                                    </div>   
                                </div>
                                </ScreenGate>

                            </div>
                        </div>
                    </div>
                </div>                
            </div>
        </div>
    </section>

    {/* Day-to-Day Use SECTION */}
    <section className="relative py-14 sm:py-20 overflow-hidden">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10">
                <ScreenGate minWidth={768}>
                {/* Left column - Content */}
                <div className="order-2 lg:order-1 relative">
                    <Image src="/dentist-day-by-day.webp" alt="dentist services available" className="h-full w-full object-cover rounded-xl" width={500} height={500} priority={true} sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                </ScreenGate>

                {/* Right column - Interactive Demo */}
                <div className="order-1 lg:order-2 relative space-y-3">
                    <Heading
                      badge="Day-to-Day Use"
                      title="Fits Smoothly, Feels Invisible, Acts as Your Team"
                      description="Truly, the strength of the best appointment software is its ability to run the clinic smoothly with minimal effort or to support your routine Practice automatically."
                    />
                    <div className="mt-6 relative">
                        {[
                        "Patient Booking Online, Any Time (Anytime booking Via link)",
                        "Instant Notification",
                        "Reminders Automation",
                        "Easy To Manage Details",
                        "Easy to Reschedule",
                        "The canceled slot frees up instantly",
                        ].map((item) => (
                            <CheckListItem key={item} text={item} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Why Manual Scheduling SECTION */}
    <section className="relative overflow-hidden py-14 sm:py-20 bg-indigo-50">            
      <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10">
          {/* Left */}
          <div className="space-y-4">
            <Heading
              badge="Why Manual Scheduling Holds Clinics Back"
              title="One System for Every Stage of Appointment"
              description="As patient demand grows, manual scheduling creates delays, front-desk strain, and inconsistent follow-up. A dedicated dentist booking system keeps every appointment organized — from the first request to the final follow-up."
            />
            <div className="relative">
              {[
                "Delayed responses weaken trust; patients look to move on.",
                "Uneven appointment scheduling leads to idle slots and long wait times",
                "Chasing patients by phone or Email is not time-consuming, but also impossible every time.",
                "Booking requests via Email, phone, and walk-ins creates confusion across your team and a bad experience for patients.",
              ].map((point) => (
                <CheckListItem key={point} text={point} />
              ))}
            </div>

            <div className="relative">
                <h3 className="text-lg font-bold text-neutral-900">Supports Every Type of Dental Clinic Appointment</h3>
                <div className="mt-2 flex flex-wrap gap-3">
                    {[
                    "Dental Checkup", "Dental Cleaning", "Dental Filling", "Tooth Extraction", "New Patient Consultation", "Orthodontic Consultation", "Post-Treatment Follow-up",
                    ].map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white/80 px-2 py-1 text-sm text-neutral-700 drop-shadow-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M20 6 9 17l-5-5"/></svg> 
                        {tag}
                    </span>
                    ))}
                </div>
                <div className="mt-4">
                    <Button buttonLink={`${REGISTER_URL}`} buttonText="Sign Up for Free" ariaLabel="Sign Up for Free" source="dentist-appointment-scheduling-software" tone="primary" />
                </div>
            </div>

          </div>
          <ScreenGate minWidth={640}>
          {/* Right */}
          <div className="relative rounded-xl bg-white/90 p-4 drop-shadow-2xl backdrop-blur">        
            <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="relative overflow-hidden hidden sm:block">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700">
                  <span className="flex text-indigo-600">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  AVAILABLE TIMES
                </div>
                <div className="mt-3 relative">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                    {[
                      "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
                    ].map((time) => (
                      <span key={time}
                        className={`rounded-xl border px-2 py-2 text-xs text-center font-medium transition-all duration-200 drop-shadow-sm ${
                          time === "10:00 AM"
                            ? "border-indigo-500 bg-gradient-to-b from-indigo-500 to-indigo-600 text-white drop-shadow-md drop-shadow-indigo-300/60"
                            : "border-neutral-200 bg-white text-neutral-700 hover:border-indigo-200 hover:bg-indigo-50"
                        }`}
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200">
                <Image src="/dentist-realty.webp" alt="Dental Clinic Appointment Schedule Interface" width={700} height={700} priority={true} sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full object-cover" />
                <div className="absolute left-2 top-2 rounded-md bg-indigo-600/90 px-2 py-1 text-xs uppercase tracking-widest text-white">Smart slots</div>
              </div>
            </div>            
            <div className="md:mt-4 flex flex-wrap items-center justify-between">
              <div className="text-sm font-semibold text-neutral-900">Dental Clinic Operations Board</div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">Overview</span>
            </div>
            <div className="mt-4 grid gap-3 grid-cols-2">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                <div className="font-semibold text-indigo-500">Dental Checkup</div>
                <div className="mt-1 text-xs text-indigo-900">12 Slots · 7 Booked</div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                <div className="font-semibold text-indigo-500">Dental Cleaning</div>
                <div className="mt-1 text-xs text-indigo-900">8 Slots · 5 Booked</div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                <div className="font-semibold text-indigo-500">Dental Filling</div>
                <div className="mt-1 text-xs text-indigo-900">9 Slots · 6 Booked</div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                <div className="font-semibold text-indigo-500">Dental Extraction</div>
                <div className="mt-1 text-xs text-indigo-900">11 Slots · 5 Booked</div>
              </div>
            </div>
          </div>
          </ScreenGate>

        </div>
      </div>
    </section>

    {/* Getting Started SECTION */}
    <section className="relative overflow-hidden py-14 sm:py-20">                
        <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10">
                {/* LEFT CONTENT */}
                <div className="relative z-10 space-y-4">
                    <Heading
                    badge="Getting Started"
                    title="Simple to Set Up, Easier to Run Every Day"
                    description="No long onboarding process. No IT knowledge required. Most clinics are taking bookings within a single afternoon."
                    />
                    <div className="relative space-y-3.5">
                        {growthRoadmap.map((point) => (
                            <div key={point.title} className="flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${point.iconWrap}`}>
                                    {point.icon}
                                </div>
                                <div className="min-w-0">
                                    <h5 className="text-md font-semibold text-slate-900">{point.title}</h5>
                                    <p>{point.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <ScreenGate minWidth={768}>
                {/* RIGHT FEATURES GRID */}
                <div className="relative">                
                    <Image src="/dentist-service-set-up.webp" alt="Dental Clinic Growth Roadmap" width={700} height={600} priority={true} sizes="(max-width: 768px) 100vw, 50vw" className="w-full h-full rounded-xl object-cover"/>
                </div>
                </ScreenGate>
            </div>
        </div>
    </section>

    {/* FAQ SECTION */} 
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.16),transparent_24%),linear-gradient(180deg,#f8fafc_0%,#ffffff_48%,#f8fafc_100%)] py-14 sm:py-20">                
        <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10">
                {/* left: Title */}
                <div className="space-y-3">
                    <Heading
                    badge="Frequently Asked Questions"
                    title="Questions Dental Clinic Owners Ask Before Getting Started"
                    description="GetSetTime is built for dental clinic owners who want to grow their business online. We answer the most common questions dental clinic owners have about our platform."
                    />
                    <ScreenGate minWidth={768}>
                    <div className="grid gap-4 sm:grid-cols-2  mt-6">
                        <Card title="Smart scheduling" description="Highlight automation, reminders, and live availability." icon={<svg className="h-8 w-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />

                        <Card title="Build trust" description="Reduce friction with short supportive answers and better clarity." icon={<svg className="h-7 w-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/><path d="M8 15H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
                        
                        <Card title="Premium feel" description="Matches polished hero and feature sections better than a plain list." icon={<svg className="h-8 w-8 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
                        
                        <Card title="Easy growth" description="Scale bookings smoothly with structured workflows and clear next steps." icon={<svg fill="#00a63e" className="h-8 w-8" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" enableBackground="new 0 0 512 512" stroke="#000000" strokeWidth="8.192"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="m266.1,237.1h-82.2c-6.2,0-10.4,5.2-10.4,10.4v243c0,6.3 5.2,10.4 10.4,10.4h82.2c5.2,0 10.4-4.2 10.4-10.4v-243c0-6.2-5.2-10.4-10.4-10.4zm-10.4,243h-61.4v-222.1h61.4v222.1z"></path> <path d="M103.7,272.6H21.5c-6.2,0-10.4,5.2-10.4,10.4v207.6c0,6.3,5.2,10.4,10.4,10.4h82.2c5.2,0,10.4-4.2,10.4-10.4V283 C114.1,276.7,108.9,272.6,103.7,272.6z M93.3,480.1H31.9V293.4h61.4V480.1z"></path> <path d="m499.2,157.8l-103-142.9c-4.2-5.2-12.5-5.2-16.6,0l-103,142.9c-4.2,5.9-2.6,15.6 8.3,15.6h51v317.1c0,6.3 5.2,10.4 10.4,10.4h82.2c5.2,0 10.4-4.2 11.4-10.4v-317h51c10.2,0 12.4-10.4 8.3-15.7zm-70.8-5.2c-6.2,0-10.4,5.2-10.4,10.4v317.1h-61.4-1v-317.1c0-6.3-5.2-10.4-10.4-10.4h-41.6l83.2-114.7 83.2,114.7h-41.6z"></path> </g> </g> </g></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
                    </div>
                    </ScreenGate>
                </div>

                {/* right: FAQ Section */}
                <div>
                    <FaqSection items={faqItems} />
                </div>
            </div>
        </div>
    </section>

    {/* Call-to-Action Section */}
    <SolutionCtaSection
      badge="Built for Dentists"
      businessType="Dentist"
      trustedBusinessContent="Trusted by dental clinics worldwide"
      trustBadges={dentistCtaTrustBadges}
    />
    </>
);
} 