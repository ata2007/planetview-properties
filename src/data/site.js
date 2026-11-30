export const COMPANY = {
  name: 'Resyd Real Estate',
  locationFocus: 'Yaba, Lagos, Nigeria',
  whatsappNumber: '',
}

export function getWhatsAppUrl(message = '') {
  const number = COMPANY.whatsappNumber.replace(/\D/g, '')
  if (!number) return null

  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${query}`
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Demo Properties', href: '#properties' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const PROPERTIES = [
  {
    id: 'yaba-apartment',
    title: 'Apartment Listing Example',
    type: 'Apartment',
    location: 'Yaba',
    tag: 'Demo property',
    description: 'Illustrative property content. No real listing or availability is implied.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'surulere-house',
    title: 'Residential Home Example',
    type: 'House',
    location: 'Surulere',
    tag: 'Demo property',
    description: 'Illustrative property content. No real listing or availability is implied.',
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'ebute-metta-land',
    title: 'Land Search Example',
    type: 'Land',
    location: 'Ebute Metta',
    tag: 'Demo property',
    description: 'Illustrative property content. No real listing or availability is implied.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
  },
]

export const DEMO_AREAS = ['Yaba', 'Surulere', 'Ebute Metta']

export const SERVICES = [
  {
    icon: 'Building2',
    title: 'Property Sales',
    description: 'Present residential sale opportunities with clear details and enquiry prompts.',
  },
  {
    icon: 'KeyRound',
    title: 'Property Rentals',
    description: 'Help visitors browse rental examples and understand how to ask about a home.',
  },
  {
    icon: 'MessagesSquare',
    title: 'Buyer & Tenant Enquiries',
    description: 'Give prospective buyers and renters a clear route to get in touch.',
  },
  {
    icon: 'Home',
    title: 'Property Management',
    description: 'Show how property management information could be presented on the site.',
  },
]

export const WHY_US = [
  {
    title: 'Browse by area',
    description: 'Explore sample property cards organized around selected Lagos areas.',
  },
  {
    title: 'Compare property types',
    description: 'Filter the illustrative examples by property category.',
  },
  {
    title: 'Clear next steps',
    description: 'Property cards lead visitors to an enquiry section for the selected example.',
  },
  {
    title: 'Client-ready content',
    description: 'Swap demo copy for Resyd-confirmed listings, services, and contact details.',
  },
]
