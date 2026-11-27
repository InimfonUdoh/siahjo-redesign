import { HardHat, Cog, Users, Layers, Package } from 'lucide-react'

/* ------------------------------------------------------------------
   Single source of truth for contact details and content.
   Image slots: set `image` on any service/project to a path such as
   '/images/projects/ige.jpg' (files go in /public/images) and the
   placeholder is replaced automatically.
------------------------------------------------------------------- */

export const SITE = {
  name: 'SIAHJO Nigeria Limited',
  short: 'SIAHJO',
  tagline: 'Industrial Supply & Workforce Solutions in Nigeria',
  phoneDisplay: '0808 031 2739',
  phoneTel: '+2348080312739',
  whatsapp: '2348080312739',
  email: 'okoninimfon2001@gmail.com',
  address: '3 Goodluck Jonathan Boulevard',
  country: 'Nigeria',
  // Add verified social profiles here, e.g. { label: 'LinkedIn', href: 'https://...' }
  socials: [],
}

export const waLink = (text = 'Hello SIAHJO, I would like to make an enquiry.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  {
    slug: 'safety-equipment-ppe',
    title: 'Safety Equipment & PPE Supply',
    short:
      'Personal protective equipment and specialised gear for demanding industrial sites.',
    icon: HardHat,
    image: null,
    intro:
      'We supply essential Personal Protective Equipment and specialised safety gear so that crews arrive on site equipped and compliant.',
    items: [
      'Safety helmets',
      'Coveralls',
      'Welding helmets',
      'Gas detectors',
      'Fire safety gear',
      'Road safety solutions',
      'Procurement services',
    ],
    serves:
      'Oil & gas operators, construction and engineering firms, and procurement teams that need dependable safety supply.',
  },
  {
    slug: 'technical-equipment-fittings',
    title: 'Technical Equipment & Industrial Fittings',
    short: 'Sourcing and delivery of technical fittings, industrial materials and equipment.',
    icon: Cog,
    image: null,
    intro:
      'We source and deliver technical fittings, industrial materials and equipment for energy and infrastructure projects, with a focus on timely, cost-effective supply.',
    items: [
      'Technical equipment',
      'Industrial fittings',
      'Industrial materials',
      'Sourcing and delivery support',
    ],
    serves:
      'Procurement professionals and contractors who require high-efficiency sourcing.',
  },
  {
    slug: 'manpower-supply',
    title: 'Manpower Supply',
    short: 'Skilled and unskilled personnel for shutdowns, maintenance and construction.',
    icon: Users,
    image: null,
    intro:
      'We provide proven, skilled personnel as well as reliable on-site labour, so projects can keep their schedules whatever their size or complexity.',
    items: [
      'Skilled manpower',
      'Unskilled manpower',
      'On-site labour for construction',
      'Support for shutdowns, decommissioning, maintenance and rehabilitation',
    ],
    serves:
      'Upstream, midstream and downstream operators, and companies handling major civil and mechanical construction projects.',
  },
  {
    slug: 'structural-steel-supply',
    title: 'Structural Steel Supply',
    short: 'Universal beams, channels and angle irons for structural work.',
    icon: Layers,
    image: null,
    intro:
      'We supply structural steel sections for civil and mechanical construction work, delivered to the specification of the project.',
    items: ['Universal Beams', 'U-Channels', 'Angle Irons'],
    serves:
      'Companies handling major civil and mechanical construction projects.',
  },
  {
    slug: 'consumables-and-tools',
    title: 'Consumables & Tools for On-Site Operations',
    short: 'Day-to-day consumables and tools that keep site operations moving.',
    icon: Package,
    image: null,
    intro:
      'Alongside larger supply, we provide the consumables and tools needed for on-site operations, so crews are not held up by small shortages.',
    items: ['Consumables', 'Tools for on-site operations', 'General industrial support'],
    serves:
      'Contractors and procurement departments supporting active industrial sites.',
  },
]

export const AUDIENCES = [
  {
    title: 'Oil & Gas Companies',
    text: 'Upstream, midstream and downstream operators needing skilled manpower, technical equipment, PPE and general industrial support.',
    focus: 'Shutdowns, decommissioning, maintenance and rehabilitation projects.',
  },
  {
    title: 'Construction & Engineering Firms',
    text: 'Companies handling major civil and mechanical construction projects that need structural materials, fittings, safety gear and reliable on-site labour.',
    focus: 'Universal Beams, U-Channels and Angle Irons for structural work.',
  },
  {
    title: 'Procurement Departments',
    text: 'Procurement professionals and contractors who require high-efficiency sourcing of materials, equipment and project support.',
    focus: 'Timely, cost-effective sourcing and supply.',
  },
]

export const VALUES = [
  {
    title: 'Integrity',
    text: 'We conduct our business with honesty, transparency and accountability, building trust with clients, partners and team members.',
  },
  {
    title: 'Reliability',
    text: 'We are dependable and responsive, committed to delivering on time and within scope, regardless of project size or complexity.',
  },
  {
    title: 'Quality',
    text: 'We strive for the highest quality in service delivery, ensuring that every project meets and exceeds expectations.',
  },
  {
    title: 'Compliance-driven',
    text: 'We work with the standards demanding industrial clients expect from their suppliers.',
  },
]

export const PROJECTS = [
  {
    id: 'ige',
    title: 'IGE Decommissioning',
    category: 'Oil & Gas',
    type: 'Decommissioning',
    text: 'Decommissioning is a core part of our project focus, supported by skilled manpower, technical equipment and PPE.',
    image: null,
  },
  {
    id: 'phrc',
    title: 'Port Harcourt Refinery Rehabilitation',
    category: 'Oil & Gas',
    type: 'Rehabilitation',
    text: 'Rehabilitation work at a major refinery, one of the named projects in our oil and gas support portfolio.',
    image: null,
  },
  {
    id: 'steel',
    title: 'Structural Steel Supply',
    category: 'Construction',
    type: 'Supply',
    text: 'Supply of Universal Beams, U-Channels and Angle Irons for civil and mechanical structural work.',
    image: null,
  },
  {
    id: 'shutdown',
    title: 'Shutdown & Maintenance Support',
    category: 'Oil & Gas',
    type: 'Maintenance',
    text: 'Skilled and unskilled manpower, PPE and industrial support for planned shutdowns and maintenance programmes.',
    image: null,
  },
  {
    id: 'civil',
    title: 'Civil & Mechanical Construction Support',
    category: 'Construction',
    type: 'Support',
    text: 'Structural materials, technical fittings, safety gear and reliable on-site labour for construction projects.',
    image: null,
  },
]

// Sample content, clearly labelled on the site. Replace with verified client feedback.
export const TESTIMONIALS = [
  {
    quote:
      'Clear communication from enquiry to delivery. The team understood what our site needed and responded quickly.',
    name: 'Sample name',
    role: 'Procurement Manager, Oil & Gas',
  },
  {
    quote:
      'Safety equipment arrived as specified and the personnel supplied were ready to work from day one.',
    name: 'Sample name',
    role: 'Site Operations Lead, Construction',
  },
  {
    quote:
      'A supplier that keeps to scope and keeps us informed. That reliability matters on a tight shutdown.',
    name: 'Sample name',
    role: 'Project Coordinator, Engineering',
  },
]

export const FAQS = [
  {
    q: 'What does SIAHJO Nigeria Limited supply?',
    a: 'We supply safety equipment and PPE, technical equipment and industrial fittings, structural steel (Universal Beams, U-Channels and Angle Irons), consumables and tools for on-site operations, and skilled and unskilled manpower.',
  },
  {
    q: 'Which sectors do you serve?',
    a: 'We support oil and gas companies (upstream, midstream and downstream), construction and engineering firms, and procurement departments and contractors.',
  },
  {
    q: 'Do you supply both skilled and unskilled workers?',
    a: 'Yes. Our manpower supply covers skilled personnel as well as reliable on-site labour.',
  },
  {
    q: 'What kinds of projects do you support?',
    a: 'Our project focus includes shutdowns, decommissioning, maintenance and rehabilitation work, along with civil and mechanical construction. Named examples include IGE Decommissioning and the Port Harcourt Refinery Rehabilitation.',
  },
  {
    q: 'Do you take on projects of any size?',
    a: 'We are committed to delivering on time and within scope regardless of project size or complexity. Contact us with your requirements and we will respond.',
  },
  {
    q: 'How do I request a quote?',
    a: 'Use the form on our Contact page, message us on WhatsApp, call, or email us. Tell us what you need, quantities if known, and your timeline.',
  },
  {
    q: 'Where are you located?',
    a: `Our address is ${SITE.address}, ${SITE.country}.`,
  },
]
