import { MapPin } from 'lucide-react'
import { DEMO_AREAS } from '../data/site'

export default function LocationExamples() {
  return (
    <section id="areas" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Demo locations</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
          Areas represented in this demo.
        </h2>
        <span className="mt-4 block h-1 w-16 rounded-full bg-gold" />
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          These are sample search areas only. They do not confirm Resyd’s office, listings, or
          operating coverage.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {DEMO_AREAS.map((area) => (
          <article
            key={area}
            className="rounded-2xl bg-white p-6 shadow-md shadow-navy/5 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
              <MapPin size={20} />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-navy">{area}</h3>
            <p className="mt-1 text-sm text-slate-500">Sample area · Lagos</p>
          </article>
        ))}
      </div>
    </section>
  )
}
