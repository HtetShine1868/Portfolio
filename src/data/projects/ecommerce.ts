import type { Project, Screenshot } from '@/types'

const shot = (file: string, width: number, height: number, caption: string, alt: string): Screenshot => ({
  src: `/work/ecommerce/${file}.webp`,
  width,
  height,
  caption,
  alt,
  kind: 'screen',
})

/** Sourced from the project README and Spring Boot source. */
export const ecommerce: Project = {
  slug: 'ecommerce-platform',
  number: '01',
  name: 'E-commerce Platform',
  category: 'ShopNow, full-stack commerce',
  variant: 'screens',
  summary:
    'A full-stack e-commerce platform designed around secure shopping experiences, product discovery, reliable checkout, and administrative management.',
  problem:
    'A shop has to stay correct when things go wrong: two people buying the last item, a customer pressing "Place order" twice, a price changing while it sits in the cart, or someone trying to sign in as somebody else.',
  solution:
    'A React storefront backed by a Spring Boot modular monolith. PostgreSQL is the only source of truth for stock, prices and totals. Redis speeds up carts, caching and rate limits, and the shop keeps working without it.',
  stack: ['React', 'Spring Boot', 'Java', 'Supabase', 'JWT', 'OAuth2'],
  features: [
    'Email verification',
    'Google and Facebook authentication',
    'Product search and filtering',
    'Personalized recommendations',
    'Shopping cart',
    'Checkout',
    'Order history',
    'Inventory management',
    'Admin analytics',
  ],
  highlights: [
    'Authentication architecture',
    'Security',
    'SQL injection prevention',
    'Inventory concurrency control',
    'Idempotent checkout',
    'Backend API architecture',
  ],
  architecture: {
    summary: 'One deployable back end split into modules, with a single database that every important decision reads from.',
    tiers: [
      {
        title: 'Client',
        nodes: [
          { name: 'React storefront', note: 'TypeScript, Vite, Tailwind' },
          { name: 'Admin views', note: 'Products, orders, analytics' },
        ],
      },
      {
        title: 'Spring Boot API',
        nodes: [
          { name: 'Security filters', note: 'JWT, OAuth2, rate limit, input guard' },
          { name: 'Checkout and cart', note: 'Server-side prices only' },
          { name: 'Recommendations', note: 'Computed in Java' },
          { name: 'Outbox worker', note: 'Order events, retries' },
        ],
      },
      {
        title: 'Data',
        nodes: [
          { name: 'PostgreSQL on Supabase', note: 'Source of truth' },
          { name: 'Redis (optional)', note: 'Cart, cache, counters' },
          { name: 'Supabase Storage', note: 'Product and review images' },
        ],
      },
    ],
    flowTitle: 'What happens when someone places an order',
    flow: [
      { title: 'Claim the attempt', detail: 'The idempotency key is claimed in its own committed transaction. A finished key returns the original order.' },
      { title: 'Re-check reality', detail: 'Current products are loaded. Inactive items or changed prices stop the order with a 409 and nothing is charged.' },
      { title: 'Take the stock', detail: 'One conditional UPDATE per item, in ascending product ID order, inside a single transaction.' },
      { title: 'Write it all or nothing', detail: 'Order, price snapshots and an outbox event commit together. Any failure rolls everything back.' },
      { title: 'Notify afterwards', detail: 'A worker claims the event with FOR UPDATE SKIP LOCKED, handles it once and retries with backoff.' },
    ],
    source: 'Back-end README and CheckoutService source',
  },
  technologies: [
    { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'] },
    { group: 'Backend', items: ['Java 21', 'Spring Boot 3.3', 'Spring Security', 'Spring Data JPA', 'OAuth2 Client', 'JJWT'] },
    { group: 'Data', items: ['PostgreSQL', 'Supabase', 'Redis'] },
  ],
  challenges: [
    { title: 'The last item in stock', detail: 'Two simultaneous buyers must never both succeed, and stock must never go negative.' },
    { title: 'The double submit', detail: 'Retries and double clicks have to produce exactly one order, even when the first response was lost.' },
    { title: 'Account takeover by email', detail: 'Someone could register a victim’s email first and wait for them to arrive through a social login.' },
    { title: 'Cross-site sign-in', detail: 'The storefront and API live on different sites, so browsers that block third-party cookies drop the session.' },
  ],
  decisions: [
    {
      title: 'A conditional update instead of pessimistic locks',
      detail: 'UPDATE … WHERE active AND stock >= quantity makes the database the referee. Updating in product ID order avoids deadlocks between multi-item orders.',
    },
    {
      title: 'Idempotency enforced by the database',
      detail: 'A unique constraint on user and key, plus a unique index on orders, backs up the application logic.',
    },
    {
      title: 'Social identities are never merged by email',
      detail: 'If the email already belongs to another sign-in method, the login is refused and the shopper is pointed to the original one.',
    },
    {
      title: 'Single-use codes for the OAuth hand-off',
      detail: 'After Google or Facebook, the storefront exchanges a short-lived random code for the session.',
    },
    {
      title: 'Injection defence in layers',
      detail: 'Queries use bound parameters. A request filter also rejects text shaped like SQL before it can be stored or searched.',
    },
    {
      title: 'An outbox instead of a message broker',
      detail: 'The event is written in the order transaction, so it cannot be lost and no extra infrastructure is needed.',
    },
  ],
  verification: [
    'Stock of 1, two buyers at once: one order created, one clean conflict, stock at 0.',
    'Four concurrent requests with the same key created one order.',
    'A multi-item order with one unavailable item rolled back completely.',
    'With Redis stopped, product reads and admin writes kept working.',
  ],
  screenshots: [
    shot('landing', 1335, 596, 'Landing page', 'ShopNow landing page with photos of kitchen, kids and daily goods and a button to sign in'),
    shot('admin-analytics', 1003, 592, 'Admin analytics: revenue, orders and top products', 'Admin dashboard with revenue cards, a revenue chart and top products'),
    shot('shop-home', 1032, 593, 'Shop home with search, categories and recently viewed items', 'Signed-in shop home with product search, category buttons and a recently viewed product'),
  ],
  lessons: [],
  limitations: [
    'Automated integration and concurrency tests are not written yet.',
    'Adding to the cart does not reserve inventory.',
    'Cancelled orders still count toward purchase-based recommendations.',
  ],
  repositories: [{ label: 'Source code (front end and back end)', url: 'https://github.com/HtetShine1868/ECOM' }],
  demoUrl: '',
}
