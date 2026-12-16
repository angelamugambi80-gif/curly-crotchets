import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Intro } from '@/components/intro'
import { FeaturedItems } from '@/components/featured-items'
import { OrderSection } from '@/components/order-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <FeaturedItems />
        <OrderSection />
      </main>
      <SiteFooter />
    </>
  )
}
