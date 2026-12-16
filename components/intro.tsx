import { BUSINESS_NAME } from '@/lib/site'

export function Intro() {
  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="border-y border-border/70 bg-card"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 md:flex-row md:items-start md:gap-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary md:w-48 md:shrink-0 md:pt-2">
          Welcome
        </p>
        <div className="flex max-w-2xl flex-col gap-4">
          <h2
            id="welcome-heading"
            className="text-balance font-heading text-3xl font-semibold tracking-tight md:text-4xl"
          >
            {`Hello, and welcome to ${BUSINESS_NAME}.`}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Every piece here is crocheted by hand and made to order, so it can
            be shaped around you. Have a look at what we make, then send us a
            note about the piece you have in mind.
          </p>
        </div>
      </div>
    </section>
  )
}
