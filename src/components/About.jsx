import { COMPANY } from '../data/site'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
            alt="Illustrative interior image for the Resyd Real Estate website demo"
            loading="lazy"
            className="h-80 w-full rounded-2xl object-cover shadow-xl shadow-navy/10 sm:h-96"
          />
          <div className="absolute -bottom-6 left-6 rounded-xl bg-navy px-5 py-4 text-white shadow-lg">
            <p className="font-display text-xl font-bold text-gold">Demo focus</p>
            <p className="text-xs font-medium uppercase tracking-wider text-white/70">
              {COMPANY.locationFocus}
            </p>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">About Us</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            A clearer way to discover property.
          </h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-gold" />

          <p className="mt-5 leading-relaxed text-slate-600">
            This private concept demonstrates how {COMPANY.name} could present property
            examples and enquiry options, with Yaba as the sample location focus.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            The listings, imagery, and nearby area examples are illustrative only. Replace
            them with Resyd-confirmed inventory, service information, and contact details
            before publishing.
          </p>

          <a
            href="#services"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy shadow-lg shadow-gold/20 transition hover:bg-gold-soft"
          >
            Learn More
          </a>

          <div className="mt-9 border-t border-slate-200 pt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sample location focus
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-navy">
              Yaba, Lagos, Nigeria
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
