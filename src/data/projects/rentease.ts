import type { Project } from '@/types'

/** Text from rentease.md. Booking features checked against the Laravel source. */
export const rentease: Project = {
  slug: 'rentease',
  number: '05',
  name: 'RentEase',
  category: 'Rental and service management',
  variant: 'roles',
  accent: '#fbbf24',
  tagline: 'Role-based rental and service management platform.',
  team: 'Team leader, five-person university team',
  summary: 'A role-based rental and service management platform.',
  proof: 'I led five people. Bookings are checked for overlaps before approval.',
  introduction: [
    'RentEase organizes rental activities and service provider workflows inside one web application.',
    'Instead of treating every user the same, it separates access and functionality by role, with structured permission management and clear boundaries between workflows.',
  ],
  problem: 'Rental and service management involves customers, property owners, service providers and administrators, each with different responsibilities.',
  problemPoints: [
    { title: 'Different responsibilities', detail: 'Giving everyone the same features creates security and management problems.' },
    { title: 'Permission management', detail: 'Controlling access gets harder as the number of roles grows.' },
    { title: 'Fragmented services', detail: 'Food and laundry services have to live in one application without mixing responsibilities.' },
    { title: 'Maintainability', detail: 'Poorly organized role-based features become difficult to maintain.' },
  ],
  solution: 'A centralized application with separate roles and permission-based features, built on Laravel authentication and Spatie Permission.',
  solutionPoints: [
    { title: 'User', detail: 'Customer-facing functionality.' },
    { title: 'Owner', detail: 'Property and owner management.' },
    { title: 'Food', detail: 'Food service provider workflows.' },
    { title: 'Laundry', detail: 'Laundry service provider workflows.' },
    { title: 'Superadmin', detail: 'Higher-level application administration.' },
  ],
  stack: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS', 'Spatie Permission'],
  features: [
    { title: 'Authentication and access', items: ['Session-based sign-in', 'Role assignment', 'Permission management', 'Access restrictions'] },
    { title: 'Rentals', items: ['Hostel room and apartment booking', 'Overlap checks on bookings', 'Single-step role applications'] },
    { title: 'Food and laundry', items: ['Food subscriptions and single orders', 'Normal and rush laundry orders', 'Distance-based service discovery'] },
    { title: 'Running the platform', items: ['Configurable commission', 'Ratings, complaints and notifications', 'Interactive Livewire and Tailwind interfaces'] },
  ],
  architecture: {
    summary: 'One Laravel application where the signed-in role decides which part of the system a person can reach. Livewire adds interactivity without a separate front end.',
    tiers: [
      {
        title: 'Roles',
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
          { name: 'Session authentication' },
          { name: 'Roles and permissions', note: 'Spatie Permission, middleware' },
          { name: 'Blade and Livewire views', note: 'Tailwind CSS' },
          { name: 'Owner, food and laundry workflows' },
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
    source: 'Project notes, documentation and Laravel source',
  },
  technologies: [
    { group: 'Backend', items: ['PHP 8.2', 'Laravel 12', 'Livewire 3'] },
    { group: 'Frontend', items: ['Laravel Blade', 'Tailwind CSS'] },
    { group: 'Database', items: ['MySQL'] },
    { group: 'Access control', items: ['Session authentication', 'Laravel Fortify', 'Spatie Permission 6.24'] },
    { group: 'Tools', items: ['Git', 'GitHub'] },
  ],
  challenges: [
    {
      title: 'Many user roles',
      detail: 'Conditional statements become hard to maintain as role-specific features grow.',
      approach: 'Structured role and permission management with Spatie Permission.',
    },
    {
      title: 'Protecting role features',
      detail: 'Hiding buttons is not security. Unauthorized routes and operations must be blocked too.',
      approach: 'Server-side authorization and middleware alongside interface-level controls.',
    },
    {
      title: 'Keeping it organized',
      detail: 'Different providers have different workflows that must stay logically separate.',
      approach: 'Organize features around role responsibilities and reusable Laravel components.',
    },
    {
      title: 'Interactive interfaces',
      detail: 'Server-rendered pages can require full reloads for small interactions.',
      approach: 'Livewire components inside the Laravel application.',
    },
  ],
  decisions: [
    { title: 'Laravel', detail: 'Established conventions for routing, authentication, database work and application logic.' },
    { title: 'Livewire', detail: 'Interactive components without a separate React application.' },
    { title: 'Spatie Permission', detail: 'Roles and permissions stay structured and easier to extend.' },
    { title: 'Session authentication', detail: 'Laravel sessions manage signed-in interactions.' },
    { title: 'MySQL', detail: 'Relational storage for application data and relationships.' },
    { title: 'Tailwind CSS', detail: 'Consistent styling and responsive layouts.' },
  ],
  screenshots: [
    { src: '/work/rentease/class-diagram.webp', alt: 'RentEase class diagram', caption: 'Class diagram', width: 1496, height: 784, kind: 'diagram' },
    { src: '/work/rentease/er-diagram.webp', alt: 'RentEase entity relationship diagram', caption: 'Entity relationship diagram', width: 2000, height: 1857, kind: 'diagram' },
    { src: '/work/rentease/use-case-diagram.webp', alt: 'RentEase use case diagram', caption: 'Use case diagram', width: 1400, height: 2384, kind: 'diagram' },
  ],
  lessons: {
    takeaway: 'Authentication and authorization are not the same: one establishes who a user is, the other what that user is allowed to do.',
    learned: [
      'Building Laravel applications',
      'Blade and Livewire',
      'Managing relational databases',
      'Session-based authentication',
      'Role-based access control',
      'Spatie Permission',
      'Separating user responsibilities',
      'Interactive interfaces',
      'Organizing maintainable back-end features',
    ],
  },
  limitations: [
    'Payments are simulated. A real gateway such as KBZPay or WavePay is a stated next step.',
    'An advanced analytics dashboard and a live deployment are listed as future work.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/RentEase' }],
  demoUrl: '',
}
