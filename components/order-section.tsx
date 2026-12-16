import { buttonVariants } from '@/components/ui/button'
import { CONTACT_EMAIL, ORDER_MAILTO } from '@/lib/site'

export function OrderSection() {
  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground md:py-20">
        <div className="flex flex-col items-center gap-6 rounded-2xl border-2 border-dashed border-primary-foreground/50 px-6 py-10 md:px-16">
          <h2
            id="order-heading"
            className="text-balance font-heading text-3xl font-semibold tracking-tight md:text-5xl"
          >
            How to order
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-primary-foreground/85">
            Email us with what you have in mind and we&apos;ll get back to you.
          </p>
          <a
            href={ORDER_MAILTO}
            className={buttonVariants({
              size: 'lg',
              variant: 'secondary',
              className: 'h-11 max-w-full rounded-full px-6 text-base',
            })}
          >
            <span className="truncate">Email {CONTACT_EMAIL}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
