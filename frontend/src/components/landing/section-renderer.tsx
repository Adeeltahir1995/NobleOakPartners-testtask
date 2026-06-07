import type { LandingPageSection } from "@nobleoak/shared"
import { CtaSection } from "./cta-section"
import { HeroSection } from "./hero-section"
import { LeadFormSection } from "./lead-form-section"
import { ServiceListSection } from "./service-list-section"

type SectionRendererProps = {
  section: LandingPageSection
  pageSlug: string
}

export function SectionRenderer({ section, pageSlug }: SectionRendererProps) {
  switch (section.type) {
    case "hero":
      return <HeroSection section={section} />
    case "serviceList":
      return <ServiceListSection section={section} />
    case "cta":
      return <CtaSection section={section} />
    case "leadForm":
      return <LeadFormSection section={section} pageSlug={pageSlug} />
  }
}
