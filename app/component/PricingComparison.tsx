"use client";

import { Fragment, useMemo, useState } from "react";
import type { ComparisonCell, PricingTier, RegionalPricing } from "@/lib/pricing-data";
import { formatPrice, plansRequestCurrency, tiersForRegion } from "@/lib/pricing-data";
import { bookingSummary, toPricingTier, type PublicPlan, type PublicPlans } from "@/lib/public-plans";
import { usePlans } from "./usePlans";
import { useRegionalPricing } from "./useRegionalPricing";
import ScreenGate from "./ScreenGate";

type ComparisonViewRow = {
  feature: string;
  cells: ComparisonCell[];
  highlight?: boolean;
  category?: string;
};

const API_CAPABILITY_ROWS: {
  feature: string;
  category?: string;
  key: keyof Pick<
    PublicPlan,
    | "publicBookingPage"
    | "emailNotifications"
    | "googleCalendarSync"
    | "whatsappAutomation"
    | "onlinePayments"
    | "additionalLocations"
  >;
}[] = [
  { category: "Booking & calendar", feature: "Online booking page", key: "publicBookingPage" },
  { feature: "Email notifications", key: "emailNotifications" },
  { feature: "Google Calendar sync", key: "googleCalendarSync" },
  { feature: "WhatsApp reminders", key: "whatsappAutomation" },
  { category: "Automation & payments", feature: "Payment processing", key: "onlinePayments" },
  { category: "Enterprise scale", feature: "Multi-location", key: "additionalLocations" },
];

function uniqueApiFeatures(plans: PublicPlan[]) {
  const seen = new Set<string>();
  const features: string[] = [];
  for (const plan of plans) {
    for (const feature of plan.features) {
      const key = feature.trim();
      if (!key) continue;
      const lookup = key.toLowerCase();
      if (seen.has(lookup)) continue;
      seen.add(lookup);
      features.push(key);
    }
  }
  return features;
}

/** "+ GST" / "+ VAT" / "" — derived from the region's tax label */
function taxSuffix(region: RegionalPricing): string {
  const label = region.taxLabel ?? "";
  if (label.includes("GST")) return " + GST";
  if (label.includes("VAT")) return " + VAT";
  return "";
}

function CellValue({
  value,
  emphasized,
  compact,
}: {
  value: ComparisonCell;
  emphasized?: boolean;
  compact?: boolean;
}) {
  if (value === true) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-emerald-500 text-white ${
          compact ? "h-7 w-7" : "mx-auto h-8 w-8"
        }`}
        aria-label="Included"
      >
        <svg className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path
            fillRule="evenodd"
            d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3-3a1 1 0 111.414-1.41l2.293 2.29 6.493-6.49a1 1 0 011.415 0z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    );
  }

  if (value === false) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-slate-100 text-slate-400 ${
          compact ? "h-7 w-7" : "mx-auto h-8 w-8"
        }`}
        aria-label="Not included"
      >
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
          <path strokeLinecap="round" d="M6 12h12" />
        </svg>
      </span>
    );
  }

  const isPrice =
    typeof value === "string" &&
    (value === "Free" || (/[$€£¥₹₩₱฿₫₺₽₴]|\b[A-Z]{3}\s+\d/.test(value) && /\d/.test(value)));

  if (emphasized || isPrice) {
    return (
      <span
        className={`shrink-0 whitespace-nowrap font-medium tabular-nums tracking-tight text-slate-900 ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        {value}
      </span>
    );
  }

  if (typeof value !== "string") {
    return <span className="font-semibold text-slate-900">{String(value)}</span>;
  }

  const tone =
    value === "Advanced" || value === "Unlimited"
      ? "bg-indigo-50 text-indigo-800 ring-indigo-200"
      : value === "Basic" || value === "Community"
        ? "bg-slate-100 text-slate-700 ring-slate-200"
        : value === "Priority" || value.includes("24/7")
          ? "bg-amber-50 text-amber-800 ring-amber-200"
          : "bg-sky-50 text-sky-900 ring-sky-200";

  return (
    <span
      className={`inline-flex max-w-full shrink-0 items-center justify-center rounded-lg px-2.5 py-1 text-sm font-semibold ring-1 sm:px-3 sm:text-sm ${tone}`}
    >
      {value}
    </span>
  );
}

function CategoryBanner({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 bg-slate-100/90 px-4 py-2.5 sm:px-5">
      <span className="h-4 w-1 rounded-full bg-indigo-500" aria-hidden />
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-700 sm:text-sm">
        {label}
      </span>
    </div>
  );
}

function CategoryRow({ label, colSpan }: { label: string; colSpan: number }) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-0">
        <CategoryBanner label={label} />
      </td>
    </tr>
  );
}

function isListedFree(price: string) {
  const amount = Number(price);
  return price === "Free" || (Number.isFinite(amount) && amount <= 0);
}

function tierPriceLabel(tier: PricingTier, fallbackCurrency: string) {
  if (isListedFree(tier.price)) return "Free";
  return formatPrice(Number(tier.price), tier.currency || fallbackCurrency);
}

function bookingFeatureLabel(plans: PublicPlan[]) {
  const periods = [...new Set(plans.map((plan) => plan.bookingLimitPeriod.trim().toLowerCase()).filter(Boolean))];
  if (periods.length === 1 && (periods[0] === "month" || periods[0] === "monthly")) return "Bookings / month";
  if (periods.length === 1 && periods[0] !== "lifetime") return `Bookings / ${periods[0]}`;
  return "Bookings";
}

function buildComparisonRows(catalog: PublicPlans): ComparisonViewRow[] {
  const plans = catalog.plans;
  const currency = catalog.priceCurrency || "INR";
  const rows: ComparisonViewRow[] = [
    {
      category: "Plans & capacity",
      feature: "Price",
      cells: plans.map((plan) => (plan.price <= 0 ? "Free" : `${formatPrice(plan.price, plan.currency || currency)} / ${plan.period || "month"}`)),
      highlight: true,
    },
    {
      feature: "Seats included",
      cells: plans.map((plan) => (plan.seats > 0 ? String(plan.seats) : "—")),
    },
    {
      feature: bookingFeatureLabel(plans),
      cells: plans.map((plan) => (plan.bookingLimit === "unlimited" ? "Unlimited" : bookingSummary(plan))),
    },
    {
      feature: "Extra seat",
      cells: plans.map((plan) =>
        plan.extraSeatPrice > 0 ? `${formatPrice(plan.extraSeatPrice, plan.currency || currency)} / ${plan.period || "month"}` : "—"
      ),
    },
  ];

  const apiFeatures = uniqueApiFeatures(plans);
  if (apiFeatures.length) {
    apiFeatures.forEach((feature, index) => {
      rows.push({
        category: index === 0 ? "Plan features" : undefined,
        feature,
        cells: plans.map((plan) => plan.features.some((item) => item.trim().toLowerCase() === feature.toLowerCase())),
      });
    });
    return rows;
  }

  for (const item of API_CAPABILITY_ROWS) {
    rows.push({
      category: item.category,
      feature: item.feature,
      cells: plans.map((plan) => plan[item.key] === true),
    });
  }

  return rows;
}

function planColumnClass(index: number, popularIndex: number, part: "head" | "body") {
  if (index !== popularIndex) {
    return part === "head" ? "bg-white" : "bg-white";
  }
  return part === "head"
    ? "relative z-10 bg-indigo-600 text-white"
    : "relative z-10 bg-indigo-50/70";
}

function ComparisonLegend({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-600 sm:justify-start sm:px-6 ${className}`}
    >
      <span className="inline-flex items-center gap-2">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
          <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3-3a1 1 0 111.414-1.41l2.293 2.29 6.493-6.49a1 1 0 011.415 0z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        Included
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
            <path strokeLinecap="round" d="M6 12h12" />
          </svg>
        </span>
        Not on plan
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-800 ring-1 ring-indigo-200">
          Label
        </span>
        Plan-specific level
      </span>
    </div>
  );
}

export default function PricingComparison() {
  const region = useRegionalPricing();
  const { plans: catalog, status } = usePlans(plansRequestCurrency(region));
  const tiers = useMemo(() => {
    if (!catalog) return [];
    return tiersForRegion(catalog.plans.map(toPricingTier), region);
  }, [catalog, region]);
  const rows = useMemo(() => (catalog ? buildComparisonRows(catalog) : []), [catalog]);
  const popularIndex = useMemo(() => {
    const index = tiers.findIndex((tier) => tier.popular);
    if (index >= 0) return index;
    return Math.min(1, Math.max(0, tiers.length - 1));
  }, [tiers]);
  const [pickedPlan, setPickedPlan] = useState<number | null>(null);
  const activePlan = tiers.length === 0 ? 0 : Math.min(pickedPlan ?? popularIndex, tiers.length - 1);

  return (
    <div className="relative">
      <div className="relative max-w-7xl mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 sm:rounded-3xl">
        {tiers.length === 0 ? (
          <p className="px-6 py-16 text-center text-sm text-slate-500">
            {status === "error" ? "Plans could not be loaded." : "Loading plans…"}
          </p>
        ) : (
          <>
            <ScreenGate maxWidth={1023}>
              {/* Mobile & tablet: plan tabs + feature list */}
              <div className="relative">
                <div className="border-b border-slate-200 bg-slate-50 p-3 sm:p-4">
                  <p className="mb-3 text-center text-sm font-medium text-slate-500">
                    Tap a plan to compare features
                  </p>
                  <div
                    className="flex gap-2 overflow-x-auto overscroll-x-contain px-1 py-1 [scrollbar-width:none] snap-x snap-mandatory"
                    role="tablist"
                    aria-label="Select pricing plan"
                  >
                    {tiers.map((tier, i) => {
                      const plan = tier.name;
                      const isActive = activePlan === i;
                      const isPopular = i === popularIndex;
                      const priceLabel = tierPriceLabel(tier, catalog?.priceCurrency || region.currency);
                      return (
                        <button
                          key={plan}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setPickedPlan(i)}
                          className={`min-w-[7.5rem] flex-1 snap-center rounded-xl border px-3 py-3 text-left transition-all sm:min-w-0 sm:px-4 ${
                            isActive
                              ? isPopular
                                ? "border-indigo-600 bg-indigo-600 text-white shadow-md"
                                : "border-indigo-500 bg-white text-slate-900 shadow-md ring-2 ring-indigo-200"
                              : "border-slate-200 bg-white text-slate-900 hover:border-indigo-200"
                          }`}
                        >
                          {isPopular && (
                            <span
                              className={`mb-2 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-indigo-600 ring-1 ring-indigo-200`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden></span>
                              Popular
                            </span>
                          )}
                          <span
                            className={`block text-xs font-medium uppercase tracking-wide ${
                              isActive && isPopular ? "text-white" : "text-indigo-700"
                            }`}
                          >
                            {plan}
                          </span>
                          
                          <span
                            className={`mt-1 block text-lg font-black leading-none sm:text-xl ${
                              isActive && isPopular ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {priceLabel}
                          </span>
                          <span
                            className={`mt-0.5 block text-xs ${
                              isActive && isPopular ? "text-indigo-100" : "text-slate-500"
                            }`}
                          >
                            {priceLabel === "Free" ? "" : `/mo${taxSuffix(region)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div role="tabpanel" aria-label={`${tiers[activePlan]?.name ?? "Plan"} features`}>
                  {rows.map((row, rowIndex) => {
                    const cell = row.cells[activePlan];
                    return (
                      <Fragment key={row.feature}>
                        {row.category && <CategoryBanner label={row.category} />}
                        <div
                          className={`flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3.5 sm:px-5 ${
                            rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                          }`}
                        >
                          <span className="min-w-0 flex-1 text-sm font-semibold leading-5 text-slate-800">
                            {row.feature}
                          </span>
                          <div className="flex shrink-0 items-center justify-end pl-2">
                            <CellValue value={cell} emphasized={row.highlight} compact />
                          </div>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>

                <ComparisonLegend />
              </div>
            </ScreenGate>

            <ScreenGate minWidth={1024}>
              {/* Desktop: full comparison table */}
              <div className="relative">
                <div className="overflow-x-auto overscroll-x-contain">
                  <table className="w-full min-w-[720px] border-collapse table-fixed">
                    <colgroup>
                      <col className="w-[32%]" />
                      {tiers.map((tier) => (
                        <col key={tier.name} />
                      ))}
                    </colgroup>
                    <thead>
                      <tr>
                        <th className="sticky left-0 z-20 border-b border-r border-slate-200 bg-slate-50 px-5 py-5 text-left align-bottom">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                            Compare
                          </span>
                          <p className="mt-1 text-base font-bold text-slate-900">What&apos;s included</p>
                        </th>
                        {tiers.map((tier, i) => {
                          const isPopular = i === popularIndex;
                          const priceLabel = tierPriceLabel(tier, catalog?.priceCurrency || region.currency);
                          return (
                            <th
                              key={tier.name}
                              className={`border-b border-slate-200 px-3 py-5 text-center align-bottom xl:px-4 ${planColumnClass(
                                i,
                                popularIndex,
                                "head"
                              )} ${isPopular ? "" : ""}`}
                            >
                              {isPopular && (
                                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                                  {tier.badge || "Most popular"}
                                </span>
                              )}
                              <div
                                className={`text-sm uppercase tracking-wide ${
                                  isPopular ? "text-white" : "text-indigo-700"
                                }`}
                              >
                                {tier.name}
                              </div>
                              <div
                                className={`mt-2 text-2xl font-semibold tracking-tight ${
                                  isPopular ? "text-white" : "text-slate-900"
                                }`}
                              >
                                {priceLabel}
                              </div>
                              <div className={`mt-0.5 text-sm ${isPopular ? "text-indigo-100" : "text-slate-500"}`}>
                                {priceLabel === "Free" ? "No credit card required" : `/month${taxSuffix(region)}`}
                              </div>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((row, rowIndex) => {
                        const zebra = rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50";
                        return (
                          <Fragment key={row.feature}>
                            {row.category && <CategoryRow label={row.category} colSpan={tiers.length + 1} />}
                            <tr className={`border-b border-slate-100 last:border-b-0 ${zebra}`}>
                              <td className={`sticky left-0 z-10 border-r border-slate-100 px-5 py-4 ${zebra}`}>
                                <span className="block text-sm font-medium leading-5 text-neutral-900">
                                  {row.feature}
                                </span>
                              </td>
                              {row.cells.map((cell, colIndex) => (
                                <td
                                  key={colIndex}
                                  className={`px-4 py-4 text-center align-middle xl:px-5 ${
                                    colIndex === popularIndex
                                      ? "border-x border-indigo-100 bg-indigo-50/70"
                                      : zebra
                                  }`}
                                >
                                  <div className="flex min-h-8 items-center justify-center">
                                    <CellValue value={cell} emphasized={row.highlight} />
                                  </div>
                                </td>
                              ))}
                            </tr>
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <ComparisonLegend />
              </div>
            </ScreenGate>
          </>
        )}
      </div>
    </div>
  );
}
