import { Search } from 'lucide-react'
import { DEMO_AREAS, PROPERTIES } from '../data/site'

const TYPES = [...new Set(PROPERTIES.map((property) => property.type))]

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-navy/50">
        {label}
      </span>
      {children}
    </label>
  )
}

const selectClass =
  'w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-navy transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30'

export default function SearchBar({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onSearch({
      location: formData.get('location'),
      type: formData.get('type'),
    })
  }

  return (
    <section aria-label="Property search" className="relative z-20 mx-auto -mt-16 w-full max-w-5xl px-4 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl bg-white p-4 shadow-xl shadow-navy/10 ring-1 ring-slate-100 sm:grid-cols-2 sm:p-5 lg:grid-cols-3"
      >
        <Field label="Location">
          <select className={selectClass} name="location" defaultValue="All areas" aria-label="Demo property area">
            <option>All areas</option>
            {DEMO_AREAS.map((loc) => (
              <option key={loc}>{loc}</option>
            ))}
          </select>
        </Field>
        <Field label="Property Type">
          <select className={selectClass} name="type" defaultValue="All types" aria-label="Property type">
            <option>All types</option>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-gold hover:text-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          >
            <Search size={17} strokeWidth={2.5} />
            Search
          </button>
        </div>
      </form>
    </section>
  )
}
