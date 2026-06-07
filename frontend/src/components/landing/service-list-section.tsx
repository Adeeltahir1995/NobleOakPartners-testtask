import { IconCheck } from "@tabler/icons-react"
import type { ServiceListSection as ServiceListSectionType } from "@nobleoak/shared"

type ServiceListSectionProps = {
  section: ServiceListSectionType
}

export function ServiceListSection({ section }: ServiceListSectionProps) {
  const { title, intro, items } = section.payload

  return (
    <section className="border-y bg-muted/35 px-6 py-20 md:px-10 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            Services
          </p>
          <h2 className="text-3xl leading-tight font-medium text-balance text-foreground md:text-4xl">
            {title}
          </h2>
          {intro ? (
            <p className="text-sm leading-6 text-muted-foreground">{intro}</p>
          ) : null}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex min-h-56 flex-col gap-5 rounded-md border bg-card p-5 shadow-sm"
            >
              <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <IconCheck aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
