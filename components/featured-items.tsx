import Image from 'next/image'

const items = [
  {
    name: 'Blankets',
    image: '/images/blanket.png',
    alt: 'Blue and white crochet granny-square blanket draped over a chair',
  },
  {
    name: 'Wearables',
    image: '/images/wearable.png',
    alt: 'Blue crochet beanie and scarf laid flat on linen',
  },
  {
    name: 'Plushies',
    image: '/images/plushie.png',
    alt: 'Small blue crochet whale plushie on a wooden shelf',
  },
]

export function FeaturedItems() {
  return (
    <section
      id="pieces"
      aria-labelledby="pieces-heading"
      className="bg-secondary"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:py-24">
        <h2
          id="pieces-heading"
          className="text-balance font-heading text-3xl font-semibold tracking-tight md:text-4xl"
        >
          What we make
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-4 rounded-3xl bg-card p-3 text-card-foreground"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={item.image || '/placeholder.svg'}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-primary/40 px-2 pb-2 pt-4">
                <h3 className="font-heading text-xl font-semibold">
                  {item.name}
                </h3>
                <span className="text-sm font-medium text-primary">
                  Made to order
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
