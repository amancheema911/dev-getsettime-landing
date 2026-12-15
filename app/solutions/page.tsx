import type { Metadata } from "next";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import Heading from "@/app/component/Heading";
import SolutionCtaSection from "@/app/component/SolutionCtaSection";
import IndustryProfessionGrid from "@/app/component/IndustryProfessionGrid";
import SolutionsHeroPreview from "@/app/component/SolutionsHeroPreview";
import BookingTypesSection from "./BookingTypesSection";
import SigngoogleButton from "@/app/component/ui/button/SigngoogleButton";
import Button from "@/app/component/ui/button/Button";
import ScreenGate from "@/app/component/ScreenGate";
import { REGISTER_URL } from "@/lib/config";
import Card from "../component/Card";

const pageUrl = `${BASE_URL}/solutions`;

export const metadata: Metadata = {
  title: `Appointment Scheduling Software by Industry and Profession | ${APP_NAME}`,
  description: `Find appointment scheduling software for doctors, dentists, salons, physiotherapy clinics, dermatologists and tutors. Explore GetSetTime.`,
  keywords: [
    "appointment scheduling software",
    "business types",
    "doctor booking software",
    "dental appointment software",
    "salon scheduling software",
    "service business booking",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: `Appointment Scheduling Software by Industry and Profession | ${APP_NAME}`,
    description: `Find appointment scheduling software for doctors, dentists, salons, physiotherapy clinics, dermatologists and tutors. Explore GetSetTime.`,
    url: pageUrl,
    type: "website",
    siteName: APP_NAME,
    locale: "en",
    images: [
      {
        url: `${BASE_URL}${contactInfo.DEFAULT_IMAGE}`,
        width: 1200,
        height: 630,
        alt: `appointment scheduling software`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Appointment Scheduling Software by Industry and Profession | ${APP_NAME}`,
    description: `Find appointment scheduling software for doctors, dentists, salons, physiotherapy clinics, dermatologists and tutors. Explore GetSetTime.`,
    images: [`${BASE_URL}${contactInfo.DEFAULT_IMAGE}`],
  },
};

const platformBenefits = [
  {
    id: "booking-link",
    title: "A Booking Page You Can Share",
    description: "Add your booking link to your website or business profile, or send it directly so people can view available times and book online.",
  },
  {
    id: "reminders",
    title: "Automated Appointment Reminders",
    description: "Keep customers informed about upcoming appointments with reminders. Check your plan for supported communication channels and reminder options.",
  },
  {
    id: "calendar-sync",
    title: "Calendar Connections",
    description: "Connect supported calendars to help keep your availability aligned with existing appointments and commitments.",
  },
  {
    id: "team",
    title: "Staff and Service Scheduling",
    description: "Organise team members, assign services, and manage individual availability so appointments are booked with the appropriate provider.",
  },
];

const iconProps = {
  className: "h-6 w-6 text-indigo-600",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
  focusable: false as const,
};

function BenefitIcon({ id }: { id: string }) {
  switch (id) {
    case "booking-link":
      return (
        <svg {...iconProps}>
          <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
          <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
          <path d="m8.5 14.2 2.2 2.2 4.3-4.4" />
        </svg>
      );
    case "reminders":
      return (
        <svg {...iconProps}>
          <path d="M6 9.2a6 6 0 1 1 12 0c0 4.2 1.4 5.6 1.4 5.6H4.6S6 13.4 6 9.2Z" />
          <path d="M10.2 18.2a2 2 0 0 0 3.6 0" />
        </svg>
      );
    case "calendar-sync":
      return (
        <svg {...iconProps}>
          <path d="M16.5 4.2h.2A2.3 2.3 0 0 1 19 6.5V8" />
          <path d="M19 5.2 16.8 7.4 19 9.6" />
          <path d="M7.5 19.8h-.2A2.3 2.3 0 0 1 5 17.5V16" />
          <path d="M5 18.8 7.2 16.6 5 14.4" />
          <rect x="7" y="7" width="10" height="10" rx="1.8" />
        </svg>
      );
    case "team":
      return (
        <svg {...iconProps}>
          <path d="M16 19.5v-1.2a3.2 3.2 0 0 0-3.2-3.2H7.2A3.2 3.2 0 0 0 4 18.3v1.2" />
          <circle cx="10" cy="8.2" r="2.6" />
          <path d="M20 19.5v-1.1a3 3 0 0 0-2.2-2.9" />
          <path d="M16.2 5.7a2.6 2.6 0 0 1 0 4.8" />
        </svg>
      );
    default:
      return null;
  }
}

export default function SolutionsPage() {
  return (
    <>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-14 sm:py-20">          
          <div className="absolute inset-0 hidden sm:block">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/3 -translate-y-1/2 w-80 h-80 bg-indigo-600/30 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap-6">
              {/* Left column - Content */}
              <div className="space-y-6">
                <Heading
                  badge="Built for every service business"
                  title="Scheduling Software for Your"
                  highlightText="Industry and Profession"
                  description="To help you manage bookings around the way your business operates. Let customers book online while you or your team stays in control of services, availability, and daily schedules."
                  headingTag="h1"
                  titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-black text-neutral-900 capitalize"
                />
                <div className="flex gap-2 max-[425px]:flex-col flex-row flex-wrap">
                  <SigngoogleButton signupSource="" />
                  <Button buttonLink={`${REGISTER_URL}`} buttonText="Get Started for Free" ariaLabel="Get Started for Free" source="" tone="dark" />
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
                                <div className="text-lg font-bold text-neutral-900">24/7</div>
                                <div className="text-xs font-semibold text-neutral-800">Online booking</div>
                            </div>
                        </div>
                        <div className="text-xs text-neutral-500">Book a visit without calling</div>
                    </div>

                    <div className="rounded-2xl border border-neutral-100 bg-white p-3 drop-shadow-sm space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </span>
                            <div>
                                <div className="text-lg font-bold text-neutral-900">3 hrs</div>
                                <div className="text-xs font-semibold text-neutral-800">Time Saved</div>
                            </div>
                        </div>
                        <div className="text-xs text-neutral-500">Daily admin time back for your team</div>
                    </div>

                    <div className="rounded-2xl border border-neutral-100 bg-white p-3 drop-shadow-sm space-y-1">
                      <div className="flex items-center gap-2">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" />
                              </svg>
                          </span>
                          <div>
                              <div className="text-lg font-bold text-neutral-900">60%</div>
                              <div className="text-xs font-semibold text-neutral-800">Fewer no-shows</div>
                          </div>
                      </div>
                      <div className="text-xs text-neutral-500">Reminders go out before every patient visit</div>
                  </div>
                  </div>
                </ScreenGate>
              </div>

              {/* Right column - Interactive Demo */}
              <div className="relative">
                <SolutionsHeroPreview />
              </div>
            </div>
          </div>
        </section>   
        
        {/* INDUSTRY SOLUTIONS SECTION */}
        <section className="relative overflow-hidden bg-slate-50 py-12 sm:py-16" aria-labelledby="industries-heading">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" aria-hidden />
          <div className="mx-auto container px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Heading
                  badge="Find your solution"
                  title="Choose Appointment Scheduling Software for Your Business"                  
                  description="Different businesses or services need different booking arrangements. Explore how GetSetTime can help you organise appointments, whether you work independently or manage a team"
                  wrapperClassName="text-center max-w-4xl mx-auto mb-8 space-y-3"
                />
            </div>
            <div className="relative">
              <IndustryProfessionGrid />
            </div>
          </div>
        </section>

        {/* BOOKING TYPES SECTION */}
        <BookingTypesSection />

        {/* PLATFORM BENEFITS SECTION */}
        <section className="bg-gradient-to-b from-white to-indigo-50 overflow-hidden py-14 sm:py-16 lg:py-20" aria-labelledby="platform-benefits-heading">
          <div className="mx-auto container px-4 sm:px-6 lg:px-8">
            <Heading            
              title="Manage Your Bookings with Connected Scheduling Tools"
              description="Bring online booking, appointment communication, and staff schedules into one place. Find the features and plan that fit your business."
              wrapperClassName="text-center max-w-4xl mx-auto mb-8 space-y-3"
            />
            <div className="mt-8 sm:mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 justify-center gap-3">
                {platformBenefits.map((benefit) => (        
                    <Card
                      key={benefit.id}          
                      title={benefit.title}
                      description={benefit.description}
                      iconNode={<BenefitIcon id={benefit.id} />}            
                    />
                ))}
              </div>
            </div>
          </div>
        </section>

        <SolutionCtaSection
          badge="Find the right setup"
          title="Make Appointment Booking Easier for Your Business"
          description="Tell us about your services, team, and scheduling requirements. We can help you explore how GetSetTime fits your appointment process."
          highlightFeatures={[
            {
              icon: <svg className="h-6 w-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" /><path d="m9 16 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
              title: "Online Booking",
              description: "Give customers a convenient way to book an available appointment.",
            },
            {
              icon: <svg className="h-6 w-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" /><path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" /></svg>,
              title: "Appointment Reminders",
              description: "Keep customers informed before their scheduled visit or session.",
            },
            {
              icon: <svg className="h-6 w-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
              title: "Team Scheduling",
              description: "Organise staff availability and the services each team member provides.",
            },
            {
              icon: <svg className="h-6 w-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 16V9M12 16V5M17 16v-3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
              title: "Flexible Booking Options",
              description: "Support the appointment formats your business needs.",
            },
          ]}         
        />
    </>
  );
}
