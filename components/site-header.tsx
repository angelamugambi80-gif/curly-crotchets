import { buttonVariants } from '@/components/ui/button'
import { BUSINESS_NAME, ORDER_MAILTO } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="border-b border-dashed border-primary/40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="font-heading text-xl font-semibold tracking-tight text-primary"
        >
          {BUSINESS_NAME}
        </a>
        <nav aria-label="Main" className="flex items-center gap-6">
          <a
            href="#pieces"
            className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline"
          >
            Pieces
          </a>
          <a
            href="#order"
            className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline"
          >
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
