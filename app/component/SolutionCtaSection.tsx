import Image from "next/image";
import type { ReactNode } from "react";
import SolutionsForm from "@/app/component/SolutionsForm";
import Heading from "@/app/component/Heading";
import {
  defaultCtaHighlightFeatures,
  defaultCtaSectionContent,
  defaultCtaTrustAvatars,
  defaultCtaTrustBadges,
  type CtaHighlightFeature,
  type CtaTrustBadge,
} from "@/lib/cta-section-data";

export type SolutionCtaSectionProps = {
  badge?: string;
  title?: string;
  description?: string;
  businessType?: string;
  highlightFeatures?: CtaHighlightFeature[];
  trustAvatars?: string[];
  trustBadges?: CtaTrustBadge[];
  trustedBusinessContent?: string;
  className?: string;
  formSlot?: ReactNode;
};

export default function SolutionCtaSection({
  badge = defaultCtaSectionContent.badge,
  title = defaultCtaSectionContent.title,
  description = defaultCtaSectionContent.description,
  businessType,
  highlightFeatures = defaultCtaHighlightFeatures,
  trustAvatars = defaultCtaTrustAvatars,
  trustBadges = defaultCtaTrustBadges,
  trustedBusinessContent = defaultCtaSectionContent.trustedBusinessContent,
  className = "",
  formSlot,
}: SolutionCtaSectionProps) {
  return (
    <section className={`w-full overflow-x-hidden bg-gradient-to-br from-indigo-500/10 via-indigo-200/20 to-indigo-500/10 py-14 sm:py-20 ${className}`}>
      <div className="container mx-auto min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-500 p-4 sm:rounded-3xl sm:p-6 md:p-8 lg:p-10">
            <div className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
              <div className="min-w-0 space-y-5 sm:space-y-6">
                <Heading
                  badge={badge}
                  title={title}
                  description={description}
                  titleClassName="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-[40px] capitalize"
                  descriptionClassName="text-sm text-white/90 sm:text-base"
                />

                <div className="space-y-4 sm:space-y-5">
                  {highlightFeatures.map((item) => (
                    <div key={item.title} className="flex items-start gap-3 sm:items-center sm:gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white drop-shadow-sm sm:h-12 sm:w-12">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white sm:text-base">{item.title}</p>
                        <p className="text-xs text-white/85 sm:text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">                  
                  <div className="rounded-2xl bg-slate-100/95 px-3 py-3 sm:px-4 sm:py-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3">
                      {trustBadges.map((item) => (
                        <div key={item.title} className="flex items-start gap-2">
                          {item.icon}
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-indigo-950">{item.title}</div>
                            <div className="text-xs text-slate-500">{item.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto w-full">
                {formSlot ?? (
                  <SolutionsForm key={businessType ?? "all"} businessType={businessType} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
