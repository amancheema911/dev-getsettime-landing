import type { Metadata } from "next";
import ContactForm from "../component/ContactForm";
import { APP_NAME, BASE_URL, LOGIN_URL, contactInfo } from "@/lib/config";
import Heading from "../component/Heading";
import Button from "../component/ui/button/Button";

export const metadata: Metadata = {
  title: `Contact & Support | ${APP_NAME}`,
  description: `Book a quick discussion with GetSetTime for help in appointment bookings and setup, or ask about scheduling software for your business`,
  keywords: [ "contact GetSetTime", "schedule a demo", "appointment scheduling support", "booking software contact", "get in touch"],
  alternates: {
    canonical: `${BASE_URL}/support`,
  },
  openGraph: {
    title: `Contact & Support | ${APP_NAME}`,
    description: `Book a quick discussion with GetSetTime for help in appointment bookings and setup, or ask about scheduling software for your business`,
    url: `${BASE_URL}/support`,
    type: "website",
    siteName: `${APP_NAME}`,
    locale: "en",
    images: [
      {
        url: `${BASE_URL}${contactInfo.logo}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact & Support | ${APP_NAME}`,
    description: `Book a quick discussion with GetSetTime for help in appointment bookings and setup, or ask about scheduling software for your business`,
  },
};

function InfoItem({
  title,
  desc,
  icon,
  iconWrap,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
  iconWrap: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${iconWrap}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <h5 className="text-md font-semibold text-slate-900">{title}</h5>
        <p>{desc}</p>
      </div>
    </div>
  );
}

export default function ContactUs() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* left: Content */}
            <div className="h-full min-h-0">
              <div className="h-full rounded-2xl bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.15),_transparent_30%),linear-gradient(180deg,#f8faff_0%,#eef2ff_100%)] drop-shadow-md p-4 sm:p-6 lg:p-8 drop-shadow-md">
                <div className="space-y-6">
                  <Heading
                    badge="Support"
                    title="Contact the GetSetTime Team"
                    description="Speak with a product specialist to explore your requirements and get started with GetSetTime."
                    headingTag="h1"
                    titleClassName="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 capitalize"
                  />
                  <ContactForm />
                </div>
              </div>
            </div>
            {/* right: Image */}
            <div className="space-y-6">
              <Heading                
                title="Have a question about scheduling or bookings?"
                description="Send us a quick message and our team will get back to you shortly. We’re happy to help you with setup, integrations, or general queries."
              />
              <div className="space-y-3.5">
                <InfoItem
                  title="Fast response"
                  desc="We usually reply within 24 hours."
                  iconWrap="bg-violet-100 text-slate-800"
                  icon={
                    <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <circle cx="12" cy="12" r="9" strokeWidth={2} />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 7v5l3 2" />
                    </svg>
                  }
                />
                <InfoItem
                  title="Simple onboarding"
                  desc="Get help setting up your booking flow."
                  iconWrap="bg-emerald-100 text-slate-800"
                  icon={
                    <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  }
                />
                <InfoItem
                  title="Human support"
                  desc="Talk to real people, not bots."
                  iconWrap="bg-sky-100 text-slate-800"
                  icon={
                    <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="w-full bg-gradient-to-br from-indigo-500/10 via-indigo-200/20 to-indigo-500/10 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-500 p-4 sm:p-10">
              <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-6">
                {/* left: Content */}
                <div className="space-y-3">
                  <Heading
                    badge="Built for Modern Business"
                    title="What would your day look like with less time spent scheduling?"
                    description="Switch your manual operations to a unified scheduling platform to meet modern needs like online booking, reminders and more."
                    titleClassName="text-2xl sm:text-3xl font-bold text-white md:text-4xl lg:text-[40px] capitalize"
                    descriptionClassName = "text-white"
                  />
                  
                  <div className="">
                    <Button buttonLink={`${LOGIN_URL}`} buttonText="Get Started" ariaLabel="Get Started" tone="light" />
                  </div>

                  <div className="flex flex-wrap gap-3 text-white">
                    {['Online booking', 'Auto reminders', 'Team calendar'].map((item) => (
                      <span key={item} className="text-white flex items-center gap-2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M20 6 9 17l-5-5"/></svg> {item}</span>
                    ))}
                  </div>
                </div>
                {/* right: Image */}
                <div className="relative mx-auto w-full hidden lg:block">
                  <div className="rounded-xl bg-white/14 sm:p-4 backdrop-blur-xl">
                    <div className="rounded-xl bg-white p-3 sm:p-4 drop-shadow-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-neutral-900">Today’s bookings</div>
                        </div>
                      </div>
                      
                      <div className="mt-4 space-y-3">
                        {[
                          { time: '10:00 AM', title: 'Consultation' },
                          { time: '12:30 PM', title: '15 Minutes chat' },
                          { time: '03:00 PM', title: 'Follow-up Call' },
                        ].map((item) => (
                          <div key={item.time} className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 sm:px-4 py-2 sm:py-3">
                            <div>
                              <div className="text-sm sm:text-base font-medium text-neutral-900">{item.title}</div>
                              <div className="text-xs sm:text-sm text-neutral-600">{item.time}</div>
                            </div>
                            <span className="rounded-md bg-emerald-50 px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-emerald-700">Confirmed</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-xl bg-indigo-50 p-4">
                        <div>Reminders sent</div>
                        <div className="text-2xl font-bold text-neutral-900">1,284</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -right-5 -bottom-6 hidden lg:block rounded-xl bg-white px-4 py-3 drop-shadow-xl animate-float">
                    <div>No-show reduction</div>
                    <div className="text-xl font-bold text-neutral-900">-32%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}