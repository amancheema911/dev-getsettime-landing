"use client";
import { useState } from "react";
import { APP_NAME, BASE_URL, socialLinks } from "@/lib/config";
import Link from "next/link";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import ScreenGate from "./ScreenGate";

type FooterNavLink = { label: string; href: string };

function FooterLinkList({ links }: { links: readonly FooterNavLink[] }) {
  return (
    <ul className="flex flex-col gap-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-label={link.label}
            className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors duration-200 hover:text-indigo-700"
          >
            <span
              className="h-1 w-1 shrink-0 rounded-full bg-slate-300 transition-colors group-hover:bg-indigo-500"
              aria-hidden
            />
            <span className="leading-snug">{link.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterNavColumn({
  id,
  title,
  links,
  openSection,
  onToggle,
}: {
  id: string;
  title: string;
  links: readonly FooterNavLink[];
  openSection: string | null;
  onToggle: (id: string) => void;
}) {
  const isOpen = openSection === id;

  return (
    <div className="w-full flex flex-col lg:items-center">
      <ScreenGate minWidth={640}>
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-4 w-1 rounded-full bg-indigo-500" aria-hidden />
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
              {title}
            </h3>
          </div>
          <FooterLinkList links={links} />
        </div>
      </ScreenGate>

      <ScreenGate maxWidth={639}>
        <div className="overflow-hidden rounded-xl bg-white/80 ring-1 ring-slate-200/80">
          <button
            type="button"
            onClick={() => onToggle(id)}
            className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left"
            aria-expanded={isOpen}
          >
            <span className="flex items-center gap-2.5">
              <span className="h-4 w-1 rounded-full bg-indigo-500" aria-hidden />
              <span className="text-sm font-bold tracking-wide text-slate-900 uppercase">
                {title}
              </span>
            </span>
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 ring-1 ring-slate-200 transition-transform duration-200 ${
                isOpen ? "rotate-45 bg-indigo-50 text-indigo-600 ring-indigo-200" : ""
              }`}
              aria-hidden
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </button>
          <div
            className="grid transition-[grid-template-rows,opacity] duration-300 ease-in-out"
            style={{
              gridTemplateRows: isOpen ? "1fr" : "0fr",
              opacity: isOpen ? 1 : 0,
            }}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="border-t border-slate-100 px-2 pb-2.5 pt-1">
                <FooterLinkList links={links} />
              </div>
            </div>
          </div>
        </div>
      </ScreenGate>
    </div>
  );
}

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const usefulLinks: FooterNavLink[] = [
    { label: "Features", href: `/features` },
    { label: "Support", href: `/support` },
    { label: "Pricing", href: `/pricing` },
    { label: "Blog", href: `/blog` },
  ];
  const solutionsLinks: FooterNavLink[] = [
    { label: "Doctor appointment Software", href: `${BASE_URL}/solutions/doctor-appointment-scheduling-software` },
    { label: "Physiotherapy appointment Software", href: `${BASE_URL}/solutions/physiotherapist-appointment-booking-software` },
    { label: "Dentist appointment Software", href: `${BASE_URL}/solutions/dentist-appointment-scheduling-software` },
    { label: "Dermatology appointment Software", href: `${BASE_URL}/solutions/dermatology-appointment-scheduling-software` },
    { label: "Salon appointment Software", href: `${BASE_URL}/solutions/salon-appointment-scheduling-software` },
    { label: "Tutor appointment Software", href: `${BASE_URL}/solutions/tutor-appointment-booking-software` },
  ];
  const resourcesLinks: FooterNavLink[] = [
    { label: "Claim Free Booking Page", href: `${BASE_URL}/claim-now-free-appointment-scheduling-software` },
    { label: "Help Center", href: `${BASE_URL}/help-center` },
    { label: "Privacy Policy", href: `${BASE_URL}/privacy-policy` },
    { label: "Terms of Conditions", href: `${BASE_URL}/terms-of-conditions` },
  ];

  const navColumns = [
    { id: "quick-links", title: "Quick Links", links: usefulLinks },
    { id: "solutions", title: "Solutions", links: solutionsLinks },
    { id: "resources", title: "Resources", links: resourcesLinks },
  ] as const;

  return (
    <footer className="relative bg-gradient-to-br from-neutral-50 via-white to-indigo-500/30 pb-16 md:pb-0 pt-14 sm:pt-20">
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="lg:col-span-1 space-y-3">
                <div><Logo /></div>
                <p>GetSetTime is a cloud-based scheduling software built for appointment-based services and businesses to manage bookings effortlessly. Simple scheduling, fewer no-shows, more time for what matters — running your practice.</p>
                {/* Social Links */}
                <div className="pt-1">                  
                  <div className="flex flex-wrap gap-2.5">
                    {socialLinks.map((item) => (
                      <Link
                        key={item.link}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 hover:text-indigo-700 hover:shadow-md hover:ring-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        dangerouslySetInnerHTML={{ __html: item.icon }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {navColumns.map((column) => (
              <div key={column.id} className="lg:col-span-1">
                <FooterNavColumn
                  id={column.id}
                  title={column.title}
                  links={column.links}
                  openSection={openSection}
                  onToggle={toggleSection}
                />
              </div>
            ))}

          </div>

          {/* Newsletter Signup */}
          <div className="py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                  <div className="font-semibold text-neutral-900">Stay Updated</div>
                  <div>Get the latest updates, tips, and scheduling best practices delivered to your inbox.</div>
              </div>
              <Newsletter className="flex flex-col sm:flex-row gap-3" />
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="py-4 border-t border-neutral-200 text-sm">
            <div className="flex flex-col sm:flex-row gap-4">
              <div>© 2026 {APP_NAME}. All rights reserved.</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};