import type { HeroSection as HeroSectionType } from "@nobleoak/shared"

type HeroSectionProps = {
  section: HeroSectionType
}

export function HeroSection({ section }: HeroSectionProps) {
  const { eyebrow, headline, subheading } = section.payload

  return (
    <section className="bg-background">
      <div className="mx-auto grid min-h-[88svh] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:px-14">
        <div className="flex max-w-3xl flex-col gap-8">
          <div className="flex flex-col gap-4">
            {eyebrow ? (
              <p className="text-xs font-medium text-muted-foreground uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="max-w-4xl text-5xl leading-[0.98] font-medium text-balance text-foreground md:text-7xl">
              {headline}
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            {subheading}
          </p>
        </div>

        <figure className="relative min-h-[420px] overflow-hidden rounded-md border bg-card shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80"
            alt="Documents and financial planning notes arranged on a desk"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-background/92 p-6 backdrop-blur">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-2xl font-medium text-foreground">3</p>
                <p className="text-muted-foreground">Core advisory lines</p>
              </div>
              <div>
                <p className="text-2xl font-medium text-foreground">1</p>
                <p className="text-muted-foreground">Coordinated strategy</p>
              </div>
              <div>
                <p className="text-2xl font-medium text-foreground">24h</p>
                <p className="text-muted-foreground">Response target</p>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
