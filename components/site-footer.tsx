import { BUSINESS_NAME, CONTACT_EMAIL } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading font-semibold text-primary">{BUSINESS_NAME}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-foreground">
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  )
}
