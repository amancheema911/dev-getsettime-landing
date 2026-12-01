import type { Metadata } from "next";
import CallToAction from "@/app/component/CallToAction";
import { APP_NAME, BASE_URL, REGISTER_URL, contactInfo } from "@/lib/config";
import ScreenGate from "@/app/component/ScreenGate";
import Heading from "@/app/component/Heading";
import SigngoogleButton from "@/app/component/ui/button/SigngoogleButton";
import Button from "@/app/component/ui/button/Button";
import Eventtype from "./Eventtype";
import TeamsServices from "./TeamsServices";
import IntakeForm from "./intakeForm";
import WorkspaceTeam from "./WorkspaceTeam";
import Card from "@/app/component/Card";
import FeatureHero from "./FeatureHero";
import AvailabilityFeature from "./availabilityFeature";

const pageUrl = `${BASE_URL}/features-new`;
const pageTitle = `Appointment Features | ${APP_NAME}`;
const pageDescription = "Discover the scheduling tools that help your business manage online bookings, coordinate teams, control availability and keep customers informed.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    type: "website",
    siteName: APP_NAME,
    locale: "en",
    images: [
      {
        url: `${BASE_URL}${contactInfo.DEFAULT_IMAGE}`,
        width: 1200,
        height: 630,
        alt: "GetSetTime workspace dashboard showing bookings, the public booking preview, and connected calendar and reminder status.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [`${BASE_URL}${contactInfo.DEFAULT_IMAGE}`],
  },
};

const features = [
  {
    title: "Qr code",
    description: "Let customers scan a QR code to open your booking page instantly.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>,
  },
  {
    title: "Waitlist software",
    description: "Fill cancelled slots automatically by notifying customers on your waitlist.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>,
  },
  {
    title: "public booking short link",
    description: "Share a simple, memorable link that takes customers directly to booking.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="m11 6 1.5-1.5a5 5 0 018.415 3.51A5 5 0 0119.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 01-8.415-3.51A5 5 0 014.5 12.5L6 11"/><path d="m9 15 6-6"/></svg>,
  },
  {
    title: "Automatic confirmation",
    description: "Send customers an instant confirmation as soon as an appointment is booked.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="M11 10v4h4"/><path d="m11 14 1.535-1.605a5 5 0 018 1.5"/><path d="M16 2v3"/><path d="m21 18-1.535 1.605a5 5 0 01-8-1.5"/><path d="M21 22v-4h-4"/><path d="M21 8.517V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.517"/><path d="M3 9h4"/><path d="M8 2v3"/></svg>,
  },
];

export default function FeaturesNewPage() {
  return (
    <> 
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
                badge="Appointment tools for service businesses"
                title="Make It Easy to Book."
                highlightText="Keep Your Day in Order."
                description="Give clients a simple way to book and pay online. Whether you run a salon, wellness studio, fitness business, or consultancy, you can manage appointments and payments in Getsettime and spend more time with clients."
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
              <FeatureHero />
            </div>
          </div>
        </div>
      </section>     

      {/* FEATURES SECTION */}
      <section className="relative pb-14 sm:py-20 bg-gradient-to-b from-white to-indigo-50 overflow-hidden">      
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
          <Heading
            badge="Smarter booking tools"
            title="Make every appointment easier to find and book"
            description="Share your booking page anywhere, capture demand with a waitlist, and keep every customer informed with automatic confirmations."
            wrapperClassName="text-center max-w-4xl mx-auto mb-8 space-y-3"
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 justify-center gap-3">
            {features.map((feature) => (
              <Card key={feature.title} title={feature.title} description={feature.description} icon={feature.icon} />
            ))}
          </div>
        </div>
      </section>

      <Eventtype />
     
      <TeamsServices />

      <AvailabilityFeature />

      <IntakeForm />

      <WorkspaceTeam />

      <CallToAction
        badge="Start with a live booking page"
        title="What would your day look like with less time spent scheduling?"
        description="Create a workspace, add your services and hours, and share the public booking link. Upgrade from pricing when the team needs more seats."
        buttonLink={`${REGISTER_URL}`}
        buttonText="Start Free"
        buttonAriaLabel="Start free with GetSetTime"
        buttonSource="features-new-cta"
        buttonTone="light"
        highlights={["Public booking page", "Team calendar", "Email and WhatsApp updates"]}
      />
    </>
  );
}
