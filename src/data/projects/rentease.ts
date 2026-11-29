import type { Project } from '@/types'

/** Sourced from the team documentation, slides and Laravel source. */
export const rentease: Project = {
  slug: 'rentease',
  number: '04',
  name: 'RentEase',
  category: 'Rental and service management',
  variant: 'roles',
  team: 'Team leader, five-person university team',
  summary: 'A role-based rental and service management platform.',
  problem:
    'Finding a room, ordering meals and getting laundry done usually means separate searches and manual coordination, while owners and service providers manage bookings and earnings on their own.',
  solution:
    'One platform that combines hostel and apartment rentals with independent food and laundry services, giving each side its own role, workflow and commission-aware view.',
  stack: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS', 'Spatie Permission'],
  features: [
    'Hostel room and apartment booking',
    'Overlap checks on bookings',
    'Food subscriptions and single orders',
    'Normal and rush laundry orders',
    'Distance-based service discovery',
    'Single-step role applications',
    'Configurable commission',
    'Ratings, complaints and notifications',
  ],
  architecture: {
    summary: 'A Laravel application where the signed-in role decides which area of the system a person can reach.',
    tiers: [
      {
        title: 'People',
        nodes: [
          { name: 'User' },
          { name: 'Owner' },
          { name: 'Food and laundry providers' },
          { name: 'Superadmin' },
        ],
      },
      {
        title: 'Laravel application',
        nodes: [
          { name: 'Role middleware and policies', note: 'Gate every area' },
          { name: 'Blade and Livewire views', note: 'Tailwind CSS' },
          { name: 'Rental, food and laundry modules' },
          { name: 'Verification email and notifications' },
        ],
      },
      {
        title: 'Data',
        nodes: [{ name: 'MySQL', note: 'Properties, bookings, orders, payments' }],
      },
    ],
    flowTitle: 'The life of a booking request',
    flow: [
      { title: 'Search', detail: 'A user filters by rent type, location, price, rating and gender policy.' },
      { title: 'Request', detail: 'They choose a hostel room or a whole apartment and send a booking.' },
      { title: 'Review', detail: 'The owner sees the request alongside competing pending requests for the same dates.' },
      { title: 'Approve safely', detail: 'Approval first checks for a confirmed stay that overlaps.' },
      { title: 'Resolve the rest', detail: 'Overlapping pending requests are rejected and people are notified.' },
    ],
    source: 'Project documentation and BookingController source',
  },
  technologies: [
    { group: 'Application', items: ['PHP 8.2', 'Laravel 12', 'Livewire 3', 'Laravel Fortify'] },
    { group: 'Interface', items: ['Blade', 'Tailwind CSS'] },
    { group: 'Data and access', items: ['MySQL', 'Spatie Permission'] },
  ],
  challenges: [
    { title: 'Two requests for the same dates', detail: 'Approving one booking has to account for every other request that overlaps it.' },
    { title: 'One account, one working role', detail: 'A person can be an owner, a food provider or a laundry provider, but only one at a time.' },
    { title: 'Only show what can deliver', detail: 'Services have a coverage radius, so results depend on where the customer is.' },
  ],
  decisions: [
    { title: 'Distance in the query', detail: 'The haversine formula runs in SQL, comparing each provider’s distance with its own service radius.' },
    { title: 'One application, one decision', detail: 'A multi-step form collects the details, and an admin approves a single record.' },
    { title: 'State-based tracking', detail: 'Clear order states and notifications replace live GPS, keeping the system reliable and simple.' },
  ],
  screenshots: [
    { src: '/work/rentease/class-diagram.webp', alt: 'RentEase class diagram', caption: 'Class diagram', width: 1496, height: 784, kind: 'diagram' },
    { src: '/work/rentease/er-diagram.webp', alt: 'RentEase entity relationship diagram', caption: 'Entity relationship diagram', width: 2000, height: 1857, kind: 'diagram' },
    { src: '/work/rentease/use-case-diagram.webp', alt: 'RentEase use case diagram', caption: 'Use case diagram', width: 1400, height: 2384, kind: 'diagram' },
  ],
  lessons: [],
  limitations: [
    'Payments are simulated. A real gateway such as KBZPay or WavePay is a stated next step.',
    'An advanced analytics dashboard and a live deployment are listed as future work.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/RentEase' }],
  demoUrl: '',
}
