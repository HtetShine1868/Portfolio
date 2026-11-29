import type { Project } from '@/types'

/** Text from savebite.md. Reservation locking, fallback parser and stack checked against the repository. */
export const savebite: Project = {
  slug: 'savebite',
  number: '03',
  name: 'SaveBite',
  category: 'AI food discovery',
  variant: 'search',
  accent: '#4ade80',
  tagline: 'Save food. Save money. Reduce waste.',
  achievement: 'Cursor Hackathon finalist',
  summary:
    'An AI-powered food discovery platform that reduces food waste by helping customers find discounted food near its expiry date and reserve it for pickup.',
  proof: 'The AI only reads the request. Every result comes from real listings in the database.',
  introduction: [
    'Restaurants, bakeries, cafés and supermarkets often have food close to its expiry date that is still good to eat. SaveBite lets them publish it as a discounted promotion that customers reserve and collect in person.',
    'What makes it different is discovery. Customers can simply describe what they want, and the AI turns that into a search of the application’s own database.',
    'It brings food businesses, customers and AI together so surplus food is easier to find and less likely to be wasted.',
  ],
  problem: 'Food businesses are left with unsold products near expiry, while people looking for affordable food have no easy way to find those deals.',
  problemPoints: [
    { title: 'For businesses', detail: 'Finding customers before good food becomes waste is difficult.' },
    { title: 'For customers', detail: 'Discounted food nearby is scattered across different businesses.' },
    { title: 'For both', detail: 'Traditional search means browsing listings, comparing prices and checking availability by hand.' },
  ],
  solution: 'A two-sided marketplace with AI-powered discovery.',
  solutionPoints: [
    { title: 'For customers', detail: 'Search and filter deals, explore what is nearby, favorite shops, reserve food for pickup, get email notifications and ask a chatbot in plain language.' },
    { title: 'For food businesses', detail: 'Create a shop profile, publish promotions with prices, quantities, schedules and expiry, and manage reservations.' },
  ],
  stack: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Gemini API', 'Google OAuth'],
  features: [
    { title: 'Accounts and roles', items: ['Customer and owner registration', 'Email and Google sign-in', 'JWT authentication', 'Role-based authorization'] },
    { title: 'Promotions', items: ['Create, edit and delete', 'Product images', 'Original and promotional prices', 'Quantities, schedule and expiry', 'Upcoming, active, sold out and expired status'] },
    { title: 'Smart discovery', items: ['Search by name, category and price', 'Browse by city and shop', 'Ending soon and nearby deals'] },
    { title: 'AI chatbot', items: ['Natural-language questions', 'Extracts product, category, place, price and timing', 'Answers with real promotions'] },
    { title: 'Walk-in reservations', items: ['Reserve within available stock', 'Confirmation', 'Owners update reservation status'] },
    { title: 'Favorites and email', items: ['Favorite shops', 'Notifications about their new promotions'] },
  ],
  architecture: {
    summary: 'A React front end and an Express API, with AI kept to one job: understanding what the customer asked.',
    tiers: [
      {
        title: 'React front end',
        nodes: [
          { name: 'Customer app', note: 'Browse, favorites, reservations' },
          { name: 'Chat widget', note: 'Natural-language search' },
          { name: 'Owner area', note: 'Shop, promotions, reservations' },
        ],
      },
      {
        title: 'Express API',
        nodes: [
          { name: 'Auth and roles', note: 'JWT, Google sign-in' },
          { name: 'Validation', note: 'Zod' },
          { name: 'Intent extraction', note: 'Gemini with a rule-based fallback' },
          { name: 'Promotions and reservations' },
          { name: 'Email notifications' },
        ],
      },
      {
        title: 'Data and services',
        nodes: [
          { name: 'Supabase PostgreSQL', note: 'The source of truth' },
          { name: 'Google Gemini API' },
          { name: 'Google OAuth' },
        ],
      },
    ],
    flowTitle: 'From a question to real food',
    flow: [
      { title: 'Ask', detail: 'A customer types something like “Show me food under 5,000 MMK”.' },
      { title: 'Interpret', detail: 'Gemini extracts structured search criteria. A rule-based parser covers for it if needed.' },
      { title: 'Validate', detail: 'The back end checks the criteria and the business rules.' },
      { title: 'Retrieve', detail: 'PostgreSQL returns the promotions that actually match.' },
      { title: 'Show', detail: 'The front end displays real listings.' },
    ],
    source: 'Project notes and repository source',
  },
  technologies: [
    { group: 'Frontend', items: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Zod'] },
    { group: 'Database', items: ['Supabase', 'PostgreSQL'] },
    { group: 'AI and sign-in', items: ['Google Gemini API', 'Google OAuth'] },
    { group: 'Tools', items: ['Cursor', 'Git', 'GitHub', 'Postman'] },
    { group: 'Deployment configuration', items: ['Netlify', 'Render'] },
  ],
  challenges: [
    {
      title: 'Preventing AI hallucinations',
      detail: 'The chatbot must never invent products, prices or availability.',
      approach: 'Separate understanding from retrieval: Gemini extracts criteria, the back end validates them and the database supplies the results.',
    },
    {
      title: 'Time-sensitive promotions',
      detail: 'Every promotion has a limited quantity and a limited window.',
      approach: 'Status is calculated from start time, end time and remaining quantity.',
    },
    {
      title: 'Role-based authorization',
      detail: 'Customers and owners need different permissions.',
      approach: 'JWT and back-end role checks, plus ownership checks so owners manage only their own shops and promotions.',
    },
    {
      title: 'Reservations and quantity',
      detail: 'Nobody should be able to reserve more food than exists.',
      approach: 'A PostgreSQL function locks the promotion row, checks the remaining quantity and only then reserves.',
    },
  ],
  decisions: [
    { title: 'AI understands, backend decides', detail: 'Gemini never creates listings. The database provides real data and the front end presents it.' },
    { title: 'Backend as the source of truth', detail: 'Prices, quantities, status, ownership and reservations are never trusted to front-end input.' },
    { title: 'A fallback without AI', detail: 'A rule-based parser reads common requests, so search still works when the model cannot answer.' },
    { title: 'Separate workflows', detail: 'Role-based authorization keeps customer activity apart from business management.' },
    { title: 'Pickup, not delivery', detail: 'Walk-in pickup keeps the model practical and focused on reducing waste.' },
  ],
  screenshots: [],
  lessons: {
    takeaway: 'Technology and AI are most useful when they are applied to a real problem rather than used to build just another application.',
    learned: [
      'Separating AI duties from business logic',
      'Relying on trustworthy data sources',
      'REST API design',
      'Authentication and role-based authorization',
      'Database-driven search',
      'Reservation workflows',
      'Front-end and back-end integration',
    ],
  },
  limitations: ['The first version covers walk-in pickup only, not delivery.'],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/savebiteee' }],
  demoUrl: '',
}
