import { buttonVariants } from '@/components/ui/button'
import { BUSINESS_NAME, ORDER_MAILTO } from '@/lib/site'

const navLinkClass =
  'hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="font-heading text-xl font-semibold tracking-tight text-primary"
        >
          {BUSINESS_NAME}
        </a>
        <nav aria-label="Main" className="flex items-center gap-6">
          <a href="#welcome" className={navLinkClass}>
            About
          </a>
          <a href="#pieces" className={navLinkClass}>
            Pieces
          </a>
          <a href="#order" className={navLinkClass}>
            How to order
          </a>
          <a
            href={ORDER_MAILTO}
            className={buttonVariants({ size: 'sm', className: 'rounded-full px-4' })}
          >
            Email us
          </a>
        </nav>
      </div>
    </header>
  )
}
