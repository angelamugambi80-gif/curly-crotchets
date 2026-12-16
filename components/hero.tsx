import Image from 'next/image'
import { buttonVariants } from '@/components/ui/button'
import { BUSINESS_NAME, ORDER_MAILTO } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="flex flex-col items-center gap-12 md:flex-row md:gap-16">
        <div className="flex flex-1 flex-col items-start gap-6">
          <p className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-primary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            Handmade crochet
          </p>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-none tracking-tighter md:text-7xl">
            {BUSINESS_NAME}
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Custom handmade crochet pieces for everyday style.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ORDER_MAILTO}
              className={buttonVariants({ size: 'lg', className: 'h-11 rounded-full px-6 text-base' })}
            >
              Start a custom order
            </a>
            <a
              href="#pieces"
              className={buttonVariants({
                size: 'lg',
                variant: 'ghost',
                className: 'h-11 rounded-full px-6 text-base',
              })}
            >
              See what we make
            </a>
          </div>
        </div>
        <div className="w-full flex-1">
          <div className="rounded-3xl border border-border/70 bg-card p-2 shadow-xl shadow-primary/10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero.png"
                alt="Hands crocheting with blue yarn and a wooden hook"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
