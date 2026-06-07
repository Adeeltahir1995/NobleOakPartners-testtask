import { IconArrowRight } from "@tabler/icons-react"
import type { CtaSection as CtaSectionType } from "@nobleoak/shared"
import { Button } from "@/components/ui/button"

type CtaSectionProps = {
  section: CtaSectionType
}

export function CtaSection({ section }: CtaSectionProps) {
  const { text, buttonLabel, targetId } = section.payload

  return (
    <section className="bg-foreground px-6 py-16 text-background md:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <p className="max-w-3xl text-2xl leading-tight font-medium text-balance md:text-4xl">
          {text}
        </p>
        <Button asChild variant="secondary" size="lg">
          <a href={`#${targetId}`}>
            {buttonLabel}
            <IconArrowRight data-icon="inline-end" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  )
}
