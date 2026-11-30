import { MessageCircle, Send } from 'lucide-react'
import { COMPANY, getWhatsAppUrl } from '../data/site'

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy transition placeholder:text-slate-400 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30'

export default function Contact({ selectedProperty }) {
  const enquiryMessage = selectedProperty
    ? `I'm viewing the demo example "${selectedProperty.title}" in ${selectedProperty.location}, Lagos. I'd like to learn about ${COMPANY.name}'s services.`
    : ''
  const whatsappUrl = getWhatsAppUrl(enquiryMessage)

  return (
    <section id="contact" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Contact</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Get In Touch.
          </h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-gold" />
          <p className="mt-5 max-w-md leading-relaxed text-slate-600">
            This private concept is not connected to Resyd’s enquiry channels. Verified contact
            details are needed before visitors can send a real enquiry.
          </p>

          <div className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <p className="font-display font-semibold text-navy">{COMPANY.locationFocus}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sample location focus only — this does not represent a Resyd office or confirmed
              service area.
            </p>
          </div>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
            >
              <MessageCircle size={17} />
              Enquire on WhatsApp
            </a>
          ) : (
            <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
              WhatsApp enquiries are disabled until Resyd provides a verified number.
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md shadow-navy/5 ring-1 ring-slate-100 sm:p-8">
          <h3 className="font-display text-xl font-bold text-navy">Send Us a Message</h3>
          <p className="mt-1 text-sm text-slate-500">
            Enquiry form preview · submissions are not sent or stored.
          </p>
          {selectedProperty && (
            <p className="mt-4 rounded-lg bg-gold/10 px-4 py-3 text-sm text-navy">
              Selected demo example: <strong>{selectedProperty.title}</strong> · {selectedProperty.location}
            </p>
          )}

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/50">
                Name
              </label>
              <input id="name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/50">
                Phone
              </label>
              <input id="phone" name="phone" type="tel" required placeholder="Your phone number" className={inputClass} />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/50">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell us what kind of property you are looking for…"
                defaultValue={enquiryMessage}
                key={selectedProperty?.id || 'general-enquiry'}
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-slate-200 px-6 py-3 text-sm font-bold text-slate-500"
            >
              <Send size={16} />
              Enquiries not connected
            </button>
            <p className="text-xs leading-relaxed text-slate-500">
              Enable this form only after Resyd supplies a verified destination for enquiries.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
