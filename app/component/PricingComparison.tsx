"use client";

import { Fragment, useMemo, useState } from "react";
import type { PricingTier, RegionalPricing } from "@/lib/pricing-data";
import { formatPrice, plansRequestCurrency, tiersForRegion } from "@/lib/pricing-data";
import { isFreePricingTier, toPricingTier, type PublicPlan, type PublicPlans } from "@/lib/public-plans";
import { usePlans } from "./usePlans";
import { useRegionalPricing } from "./useRegionalPricing";

type ComparisonCell = boolean | string;

type ComparisonViewRow = {
  feature: string;
  cells: ComparisonCell[];
  category?: string;
};

function isEnterpriseName(name: string) {
  return name.trim().toLowerCase() === "enterprise";
}

function featureKey(feature: string) {
  return feature.trim().toLowerCase();
}

function planListsFeature(plan: PublicPlan, feature: string) {
  const key = featureKey(feature);
  return plan.features.some((item) => featureKey(item) === key);
}

function planIncludesFeature(plans: PublicPlan[], planIndex: number, feature: string) {
  return plans.slice(0, planIndex + 1).some((plan) => planListsFeature(plan, feature));
}

function taxSuffix(region: RegionalPricing) {
  const label = region.taxLabel ?? "";
  if (label.includes("GST")) return " + GST";
  if (label.includes("VAT")) return " + VAT";
  return "";
}

function bookingValue(plan: PublicPlan) {
  if (plan.bookingLimit === "unlimited") return "Unlimited";
  return String(plan.bookingLimit);
}

function bookingLabel(plans: PublicPlan[]) {
  const periods = [...new Set(plans.map((plan) => plan.bookingLimitPeriod.trim().toLowerCase()).filter(Boolean))];
  if (periods.length === 1 && (periods[0] === "month" || periods[0] === "monthly")) return "Monthly bookings";
  if (periods.length === 1 && periods[0] !== "lifetime") return `Bookings / ${periods[0]}`;
  return "Bookings";
}

function tierPriceLabel(tier: PricingTier, fallbackCurrency: string) {
  if (isEnterpriseName(tier.name)) return "Contact team";
  if (isFreePricingTier(tier)) return "Free";
  return formatPrice(Number(tier.price), tier.currency || fallbackCurrency);
}

function tierPriceHint(tier: PricingTier, region: RegionalPricing) {
  if (isEnterpriseName(tier.name)) return "";
  if (isFreePricingTier(tier)) return "No credit card required";
  return `/month${taxSuffix(region)}`;
}

function buildComparisonRows(catalog: PublicPlans): ComparisonViewRow[] {
  const plans = catalog.plans;
  const rows: ComparisonViewRow[] = [
    {
      category: "Plans & capacity",
      feature: bookingLabel(plans),
      cells: plans.map((plan) => bookingValue(plan)),
    },
    {
      feature: "Seats included",
      cells: plans.map((plan) => (plan.seats > 0 ? String(plan.seats) : "—")),
    },
  ];

  const seen = new Set<string>();
  plans.forEach((plan) => {
    const introduced = plan.features.filter((feature) => {
      const key = featureKey(feature);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    introduced.forEach((feature, index) => {
      rows.push({
        category: index === 0 ? plan.name : undefined,
        feature,
        cells: plans.map((_, planIndex) => planIncludesFeature(plans, planIndex, feature)),
      });
    });
  });

  return rows;
}

function CellValue({ value, compact }: { value: ComparisonCell; compact?: boolean }) {
  if (value === true) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-emerald-500 text-white ${
          compact ? "h-6 w-6" : "h-7 w-7"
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
      <span className="text-base leading-none text-slate-300" aria-label="Not included">
        —
      </span>
    );
  }

  return (
    <span className={`font-semibold tabular-nums tracking-tight text-slate-900 ${compact ? "text-sm" : "text-base"}`}>
      {value}
    </span>
  );
}

function CategoryBanner({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 sm:px-5">
      <span className="h-4 w-1 rounded-full bg-indigo-500" aria-hidden />
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-600">{label}</span>
    </div>
  );
}

function ComparisonLegend() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-600 sm:justify-start sm:px-6">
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
        <span className="text-slate-300">—</span>
        Not included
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
  const currency = catalog?.priceCurrency || region.currency;

  return (
    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 sm:rounded-3xl">
      {tiers.length === 0 ? (
        <p className="px-6 py-16 text-center text-sm text-slate-500">
          {status === "error" ? "Plans could not be loaded." : "Loading plans…"}
        </p>
      ) : (
        <>
          <div className="lg:hidden">
            <div className="border-b border-slate-200 bg-slate-50 p-3 sm:p-4">
              <p className="mb-3 text-center text-sm font-medium text-slate-500">Choose a plan to see what it includes</p>
              <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Select pricing plan">
                {tiers.map((tier, i) => {
                  const isActive = activePlan === i;
                  const isPopular = i === popularIndex;
                  const priceLabel = tierPriceLabel(tier, currency);
                  const priceHint = tierPriceHint(tier, region);
                  return (
                    <button
                      key={tier.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setPickedPlan(i)}
                      className={`rounded-xl border px-3 py-3 text-left transition-all ${
                        isActive
                          ? isPopular
                            ? "border-indigo-600 bg-indigo-600 text-white shadow-md"
                            : "border-indigo-500 bg-white text-slate-900 shadow-md ring-2 ring-indigo-200"
                          : "border-slate-200 bg-white text-slate-900 hover:border-indigo-200"
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold uppercase tracking-wide ${
                          isActive && isPopular ? "text-indigo-100" : "text-indigo-700"
                        }`}
                      >
                        {tier.name}
                      </span>
                      {isPopular && (
                        <span
                          className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isActive ? "bg-white/15 text-white" : "bg-indigo-50 text-indigo-700"
                          }`}
                        >
                          Popular
                        </span>
                      )}
                      <span
                        className={`mt-1 block text-lg font-bold leading-none ${
                          isActive && isPopular ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {priceLabel}
                      </span>
                      {priceHint ? (
                        <span className={`mt-1 block text-xs ${isActive && isPopular ? "text-indigo-100" : "text-slate-500"}`}>
                          {priceHint}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div role="tabpanel" aria-label={`${tiers[activePlan]?.name ?? "Plan"} features`}>
              {rows.map((row, rowIndex) => (
                <Fragment key={row.feature}>
                  {row.category && <CategoryBanner label={row.category} />}
                  <div
                    className={`flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3.5 sm:px-5 ${
                      rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                    }`}
                  >
                    <span className="min-w-0 flex-1 text-sm font-medium leading-5 text-slate-800">{row.feature}</span>
                    <div className="flex shrink-0 items-center justify-end pl-2">
                      <CellValue value={row.cells[activePlan]} compact />
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>

            <ComparisonLegend />
          </div>

          <div className="hidden lg:block">
            <div className="overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[860px] border-collapse table-fixed">
                <colgroup>
                  <col className="w-[30%]" />
                  {tiers.map((tier) => (
                    <col key={tier.name} />
                  ))}
                </colgroup>
                <thead>
                  <tr>
                    <th className="sticky left-0 z-20 border-b border-r border-slate-200 bg-slate-50 px-5 py-5 text-left align-bottom">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Compare</span>
                      <p className="mt-1 text-base font-bold text-slate-900">What&apos;s included</p>
                    </th>
                    {tiers.map((tier, i) => {
                      const isPopular = i === popularIndex;
                      const priceLabel = tierPriceLabel(tier, currency);
                      const priceHint = tierPriceHint(tier, region);
                      return (
                        <th
                          key={tier.name}
                          className={`border-b border-slate-200 px-3 py-5 text-center align-bottom xl:px-4 ${
                            isPopular ? "bg-indigo-600 text-white" : "bg-white"
                          }`}
                        >
                          {isPopular ? (
                            <span className="mb-2 inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-white/25">
                              {tier.badge || "Most popular"}
                            </span>
                          ) : (
                            <span className="mb-2 block h-[22px]" aria-hidden />
                          )}
                          <div className={`text-sm font-semibold uppercase tracking-wide ${isPopular ? "text-white" : "text-indigo-700"}`}>
                            {tier.name}
                          </div>
                          <div className={`mt-2 text-2xl font-semibold tracking-tight ${isPopular ? "text-white" : "text-slate-900"}`}>
                            {priceLabel}
                          </div>
                          {priceHint ? (
                            <div className={`mt-0.5 text-sm ${isPopular ? "text-indigo-100" : "text-slate-500"}`}>{priceHint}</div>
                          ) : (
                            <div className="mt-0.5 h-5" aria-hidden />
                          )}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <Fragment key={row.feature}>
                      {row.category && (
                        <tr>
                          <td colSpan={tiers.length + 1} className="p-0">
                            <CategoryBanner label={row.category} />
                          </td>
                        </tr>
                      )}
                      <tr className="border-b border-slate-100 last:border-b-0">
                        <th
                          scope="row"
                          className="sticky left-0 z-10 border-r border-slate-100 bg-white px-5 py-3.5 text-left"
                        >
                          <span className="block text-sm font-medium leading-5 text-neutral-900">{row.feature}</span>
                        </th>
                        {row.cells.map((cell, colIndex) => (
                          <td
                            key={`${row.feature}-${tiers[colIndex]?.name ?? colIndex}`}
                            className={`px-3 py-3.5 text-center align-middle xl:px-4 ${
                              colIndex === popularIndex ? "bg-indigo-50/80" : "bg-white"
                            }`}
                          >
                            <div className="flex min-h-7 items-center justify-center">
                              <CellValue value={cell} />
                            </div>
                          </td>
                        ))}
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            <ComparisonLegend />
          </div>
        </>
      )}
    </div>
  );
}
