import { APP_NAME, BASE_URL, contactInfo, LOGIN_URL } from "@/lib/config";
import { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "./component/CallToAction";
import Card from "./component/Card";
import { CheckListItem } from "./component/CheckList";
import { FaqSection } from "./component/FaqSection";
import Features from "./component/Features";
import Heading from "./component/Heading";
import HeroBanner from "./component/HeroBanner";
import InteractiveCalendar from "./component/InteractiveCalendar";
import ScreenGate from "./component/ScreenGate";
import Pricing from "./component/Pricing";
import TrustedCompanies from "./component/TrustedCompanies";
import { homePageFaqs } from "@/lib/schema";
import PublicBooking from "./component/PublicBooking";

export const metadata: Metadata = {
  title: `Appointment Scheduling Software for Professional and Businesses - ${APP_NAME}`,
  description: `Let customers book online with GetSetTime. Manage appointments, availability and team schedules for your salon, clinic or service business.`,
  keywords: ["appointment scheduling app", "scheduling management software", "online appointment booking", "calendar management system", " scheduling tool", "appointment management app",],
  alternates: {
    canonical: `${BASE_URL}`,
  },
  openGraph: {
    title: `Appointment Scheduling Software for Professional and Businesses - ${APP_NAME}`,
    description: `Let customers book online with GetSetTime. Manage appointments, availability and team schedules for your salon, clinic or service business.`,
    url: `${BASE_URL}`,
    type: "website",
    siteName: `${APP_NAME}`,
    locale: "en",
    images: [
      {
        url: `${BASE_URL}${contactInfo.DEFAULT_IMAGE}`,
        width: 1200,
        height: 630,
        alt: `scheduling management software`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Appointment Scheduling Software for Professional and Businesses - ${APP_NAME}`,
    description: `Let customers book online with GetSetTime. Manage appointments, availability and team schedules for your salon, clinic or service business.`,
    images: [`${BASE_URL}${contactInfo.DEFAULT_IMAGE}`],
  },
};

const faqItems = homePageFaqs.map((faq) => ({
  title: faq.question,
  content: faq.answer.replace(/\n\n/g, "<br/><br/>").replace(/\n/g, "<br/>"),
}));

export default function Home() {

  const whatsappFeatures = [
    "Instant booking confirmation",
    "Reminder Automation",
    "Reschedule links in chat",
    "No manual interruption needed",
  ];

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

  const industries = [
    {
      label: "Clinics",
      href: "/solutions/doctor-appointment-scheduling-software",
      icon: ( <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </svg>
      ),
    },
    {
      label: "Salons",
      href: "/solutions/salon-appointment-scheduling-software",
      icon: (<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.42 9.42 8 12"/><circle cx="4" cy="8" r="2"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m14 6-8.58 8.58"/><circle cx="4" cy="16" r="2"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.8 14.8 14 18"/>
      </svg>
      ),
    },
    {
      label: "Consultants",
      href: "/solutions",
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>),
    },
    {
      label: "Real Estate",
      href: "/solutions",
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>),
    },
    {
      label: "Fitness",
      href: "/solutions",
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/></svg>),
    },
    {
      label: "Agencies",
      href: "/solutions",
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>),
    },
  ];

  return (
    <>
      <HeroBanner />

      <section className="relative overflow-hidden bg-slate-50 pt-12 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" aria-hidden />
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <Heading
              title="Built for your business"
              description="The same booking page, shaped around the appointments your clients already expect."
            />
          </div>
          <ul className="mx-auto grid w-full max-w-md grid-cols-2 justify-items-center gap-4 sm:max-w-2xl sm:grid-cols-3 sm:gap-5 lg:max-w-3xl lg:grid-cols-3 lg:gap-4 xl:max-w-none xl:grid-cols-6">
            {industries.map((item, index) => {
              const tones = [
                "bg-rose-50 text-rose-600",
                "bg-fuchsia-50 text-fuchsia-600",
                "bg-indigo-50 text-indigo-600",
                "bg-amber-50 text-amber-600",
                "bg-emerald-50 text-emerald-600",
                "bg-violet-50 text-violet-600",
              ];
              return (
                <li key={item.label} className="w-full max-w-[11.5rem] lg:max-w-none">
                  <Link href={item.href} aria-label={`${item.label} scheduling software`} className="flex h-full flex-col items-center rounded-2xl border border-white bg-white p-4 text-center shadow-sm shadow-slate-200/70 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    <span className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl [&_svg]:h-5 [&_svg]:w-5 ${tones[index % tones.length]}`}>
                      {item.icon}
                    </span>
                    <span className="block text-sm font-semibold leading-tight text-neutral-900">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <TrustedCompanies />

      <ScreenGate minWidth={768}>
        <Features />
      </ScreenGate>
      

      <section className="relative overflow-hidden bg-[#f5f7ff] py-14 sm:py-20">        
        <div className="absolute inset-0 hidden sm:block">
          <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute right-[-80px] top-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute bottom-[-120px] left-1/3 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />
        </div>
        <div className="relative mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:gap-10 lg:grid-cols-2">
              {/* left: Content */}
              <div className="space-y-3">
                <Heading
                  badge="WhatsApp automation"
                  title="Instant Confirmation, Reminder Via WhatsApp"                  
                  description={
                    <>
                      Nowadays, WhatsApp is one of the most reliable apps for community communication. GetSetTime's built-in feature lets you communicate easily.  Whether you need to send booking confirmations, appointment reminders, or follow-ups.
                    </>
                  }
                />
                <div className="grid sm:grid-cols-2">
                  {whatsappFeatures.map((item) => (
                    <CheckListItem key={item} text={item} />
                  ))}
                </div>
              </div>

              {/* right: Image */}
              <div className="relative flex justify-center">
                <div className="relative w-full">
                  <div className="absolute left-4 top-6 h-48 w-48 rounded-full bg-indigo-600/30 blur-3xl sm:left-10 sm:top-10 sm:h-64 sm:w-64 lg:h-72 lg:w-72" />

                  <div className="relative rounded-2xl z-2 sm:bg-white/80 sm:p-4 shadow-xl">
                    <div className="overflow-hidden rounded-2xl border border-neutral-200 drop-shadow-inner">
                      <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500 drop-shadow-xl drop-shadow-emerald-500/30">
                            <svg width="30px" height="30px" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M16 31C23.732 31 30 24.732 30 17C30 9.26801 23.732 3 16 3C8.26801 3 2 9.26801 2 17C2 19.5109 2.661 21.8674 3.81847 23.905L2 31L9.31486 29.3038C11.3014 30.3854 13.5789 31 16 31ZM16 28.8462C22.5425 28.8462 27.8462 23.5425 27.8462 17C27.8462 10.4576 22.5425 5.15385 16 5.15385C9.45755 5.15385 4.15385 10.4576 4.15385 17C4.15385 19.5261 4.9445 21.8675 6.29184 23.7902L5.23077 27.7692L9.27993 26.7569C11.1894 28.0746 13.5046 28.8462 16 28.8462Z" fill="#BFC8D0"></path> <path d="M28 16C28 22.6274 22.6274 28 16 28C13.4722 28 11.1269 27.2184 9.19266 25.8837L5.09091 26.9091L6.16576 22.8784C4.80092 20.9307 4 18.5589 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16Z" fill="url(#paint0_linear_87_7264)"></path> <path fillRule="evenodd" clipRule="evenodd" d="M16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2C8.26801 2 2 8.26801 2 16C2 18.5109 2.661 20.8674 3.81847 22.905L2 30L9.31486 28.3038C11.3014 29.3854 13.5789 30 16 30ZM16 27.8462C22.5425 27.8462 27.8462 22.5425 27.8462 16C27.8462 9.45755 22.5425 4.15385 16 4.15385C9.45755 4.15385 4.15385 9.45755 4.15385 16C4.15385 18.5261 4.9445 20.8675 6.29184 22.7902L5.23077 26.7692L9.27993 25.7569C11.1894 27.0746 13.5046 27.8462 16 27.8462Z" fill="white"></path> <path d="M12.5 9.49989C12.1672 8.83131 11.6565 8.8905 11.1407 8.8905C10.2188 8.8905 8.78125 9.99478 8.78125 12.05C8.78125 13.7343 9.52345 15.578 12.0244 18.3361C14.438 20.9979 17.6094 22.3748 20.2422 22.3279C22.875 22.2811 23.4167 20.0154 23.4167 19.2503C23.4167 18.9112 23.2062 18.742 23.0613 18.696C22.1641 18.2654 20.5093 17.4631 20.1328 17.3124C19.7563 17.1617 19.5597 17.3656 19.4375 17.4765C19.0961 17.8018 18.4193 18.7608 18.1875 18.9765C17.9558 19.1922 17.6103 19.083 17.4665 19.0015C16.9374 18.7892 15.5029 18.1511 14.3595 17.0426C12.9453 15.6718 12.8623 15.2001 12.5959 14.7803C12.3828 14.4444 12.5392 14.2384 12.6172 14.1483C12.9219 13.7968 13.3426 13.254 13.5313 12.9843C13.7199 12.7145 13.5702 12.305 13.4803 12.05C13.0938 10.953 12.7663 10.0347 12.5 9.49989Z" fill="white"></path> <defs> <linearGradient id="paint0_linear_87_7264" x1="26.5" y1="7" x2="4" y2="28" gradientUnits="userSpaceOnUse"> <stop stopColor="#5BD066"></stop> <stop offset="1" stopColor="#27B43E"></stop> </linearGradient> </defs> </g></svg>
                          </div>
                          <div>
                            <p className="font-semibold text-neutral-800">GetSetTime</p>
                            <div className="text-neutral-700">online now</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.08),_transparent_35%),linear-gradient(180deg,#f7f4ee_0%,#f4efe5_100%)] px-4 py-4 sm:px-6 sm:py-6">
                        <div className="w-fit rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm text-neutral-700 drop-shadow-sm">
                          <p>Hi Nora 👋</p>
                          <p>Your appointment is confirmed for <strong>Tomorrow at 4:00 PM.</strong></p>
                        </div>
                        <div className="ml-auto w-fit rounded-2xl rounded-tr-md bg-gradient-to-r from-emerald-500 to-green-500 px-4 py-3 text-white drop-shadow-sm">
                          <p>Great, thank you.</p>
                        </div>
                        <div className="w-fit rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm text-neutral-600 drop-shadow-sm">
                          <p>Hi Nora, this is a reminder for your<br/> Consultation with Dr. Sharma <strong>Tomorrow at 4:00 PM</strong> <br/>Reply to confirm or reschedule.</p>
                          {/* <div className="mt-1 rounded-xl bg-neutral-100 p-2">
                            <p className="text-sm text-neutral-600">Need to reschedule? Tap below</p>
                            <span className="inline-flex items-center rounded-md bg-white px-2 py-1 text-xs font-medium text-indigo-600 drop-shadow-sm">Manage booking</span>
                          </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <ScreenGate minWidth={1024}>
                    <div className="absolute -left-0 lg:-left-5 -top-5 z-1 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 drop-shadow-xl p-4 animate-float">
                      <svg width="40px" height="40px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" id="chat-alt-3" className="icon glyph " fill="#fff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M19.91,16.51A8.45,8.45,0,0,0,22,11c0-5-4.49-9-10-9S2,6,2,11s4.49,9,10,9a10.9,10.9,0,0,0,3-.41l4.59,2.3A.91.91,0,0,0,20,22a1,1,0,0,0,.62-.22,1,1,0,0,0,.35-1ZM8,12a1,1,0,1,1,1-1A1,1,0,0,1,8,12Zm4,0a1,1,0,1,1,1-1A1,1,0,0,1,12,12Zm4,0a1,1,0,1,1,1-1A1,1,0,0,1,16,12Z"></path></g></svg>
                    </div>

                    <div className="absolute right-5 -top-10 z-2 rounded-xl bg-white px-4 py-4 drop-shadow-sm animate-float ">
                      <div className="text-sm uppercase">No-show reduction</div>
                      <div className="text-2xl font-bold text-neutral-900">32%</div>
                      <p className="font-medium text-indigo-600">Reminder automation</p>
                    </div>

                    <div className="absolute -bottom-10 right-5 z-2 rounded-xl bg-white px-4 py-4 drop-shadow-sm animate-float">
                      <div className="text-sm uppercase">Delivery</div>
                      <div className="text-2xl font-bold text-neutral-900">Instant</div>
                      <p className="font-medium text-neutral-600">confirmation after booking</p>
                    </div>

                    <div className="absolute -left-0 lg:-left-6 bottom-45 z-2 rounded-xl bg-white px-4 py-4 drop-shadow-sm animate-float">
                      <div className="text-sm uppercase">Message status</div>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="font-medium text-emerald-600">Delivered instantly</div>
                      </div>
                    </div>
                  </ScreenGate>

                </div>
              </div>
          </div>
        </div>
      </section>

      <ScreenGate minWidth={768}>
        <InteractiveCalendar />
      </ScreenGate>

      <section className="relative py-14 sm:py-20">
        <div className="absolute w-full inset-0 bg-gradient-to-br from-transparent via-indigo-400/20 to-transparent pointer-events-none"></div>
        <div className="relative z-10 mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:gap-10 lg:grid-cols-2">
            {/* left: Content */}
            <div className="relative space-y-3">
              <Heading
                badge="Public Booking Page"
                title="Let customers book without calling you"
                description="Make yourself or your business easy to find so customers can reach you quickly. Then your booking link becomes important; make sure it's available. An easy way is to share it on your social media pages, website, and GBP."
                headingTag="h3"
              />
              <div className="space-y-3 pt-1">
                {BOOKING_STEPS.map((step) => (
                <div key={step.number} className="flex items-center gap-3.5 rounded-2xl border border-slate-200/85 bg-white/90 p-3.5 shadow-2xs transition-colors hover:border-[#5B5DFE]/30 hover:bg-white">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B5DFE]/10 text-[#5B5DFE]">
                    {step.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#5B5DFE]">{step.number}</span>
                      </div>
                      {/* <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {step.description}
                      </p> */}
                    </div>
                </div>
                ))}
              </div>              
            </div>

            {/* right: Image */}
            <div className="relative">
              <PublicBooking />              
            </div>
          </div>
        </div>
      </section>

      <Pricing pricingSource="home-pricing" />

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.16),transparent_24%),linear-gradient(180deg,#f8fafc_0%,#ffffff_48%,#f8fafc_100%)] py-14 sm:py-20">
        
        <div className="absolute inset-0 pointer-events-none hidden sm:block">
          <div className="absolute left-[-6rem] top-20 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute right-[-3rem] top-10 h-44 w-44 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />
        </div>

        <div className="relative mx-auto grid container gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 px-4 sm:px-6 lg:px-8">
          {/* left: Title */}
          <div className="space-y-3">
            <Heading
              badge="Frequently Asked Questions"
              title="Feel Free To Ask About GetSetTime"
              description="We will be happy to answer your queries for GetSetTime. Here, we have answered some common queries to help you learn about our appointment scheduling software."
            />
            <ScreenGate minWidth={768}>
              <div className="grid gap-4 sm:grid-cols-2 mt-6 grid">
                <Card title="Start Without Paying" description="No credit card required; terms and conditions apply." icon={<svg className="h-8 w-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />

                <Card title="Upgrade anytime" description="When you need to, you can upgrade your plan; as your team grows, bookings increase." icon={<svg className="h-7 w-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/><path d="M8 15H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
                
                <Card title="Work On Your Own Rules" description="You're free to set up your availability, create events, and customise reminders and notifications." icon={<svg className="h-8 w-8 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
                
                <Card title="No More Missed Bookings" description="You are available 24/7 for appointment bookings; your clients can book any time for upcoming visits, no calling needed." icon={<svg fill="#00a63e" className="h-8 w-8" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" enableBackground="new 0 0 512 512" stroke="#000000" strokeWidth="8.192"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="m266.1,237.1h-82.2c-6.2,0-10.4,5.2-10.4,10.4v243c0,6.3 5.2,10.4 10.4,10.4h82.2c5.2,0 10.4-4.2 10.4-10.4v-243c0-6.2-5.2-10.4-10.4-10.4zm-10.4,243h-61.4v-222.1h61.4v222.1z"></path> <path d="M103.7,272.6H21.5c-6.2,0-10.4,5.2-10.4,10.4v207.6c0,6.3,5.2,10.4,10.4,10.4h82.2c5.2,0,10.4-4.2,10.4-10.4V283 C114.1,276.7,108.9,272.6,103.7,272.6z M93.3,480.1H31.9V293.4h61.4V480.1z"></path> <path d="m499.2,157.8l-103-142.9c-4.2-5.2-12.5-5.2-16.6,0l-103,142.9c-4.2,5.9-2.6,15.6 8.3,15.6h51v317.1c0,6.3 5.2,10.4 10.4,10.4h82.2c5.2,0 10.4-4.2 11.4-10.4v-317h51c10.2,0 12.4-10.4 8.3-15.7zm-70.8-5.2c-6.2,0-10.4,5.2-10.4,10.4v317.1h-61.4-1v-317.1c0-6.3-5.2-10.4-10.4-10.4h-41.6l83.2-114.7 83.2,114.7h-41.6z"></path> </g> </g> </g></svg>} iconWrapperClassName = "flex h-8 w-8 items-center justify-center" wrapperClassName = "relative" />
              </div>
            </ScreenGate>

          </div>
          {/* right: FAQ Section */}
          <div>
            <FaqSection items={faqItems} />
          </div>
        </div>
      </section>

      <CallToAction
        badge="Built for Modern Business"
        title="What would your day look like with less time spent scheduling?"
        description="Switch your manual operations to a unified scheduling platform to meet modern needs like online booking, reminders and more."
        buttonLink={`${LOGIN_URL}`}
        buttonText="Sign Up for Free"
        buttonAriaLabel="Get Started - Home"
        buttonSource="home-cta"
        buttonTone="light"
        highlights={["Online booking", "Auto reminders", "Team calendar"]}
      />

    </>
  );
}