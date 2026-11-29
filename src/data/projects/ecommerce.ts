import type { Project, Screenshot } from '@/types'

const shot = (file: string, width: number, height: number, caption: string, alt: string): Screenshot => ({
  src: `/work/ecommerce/${file}.webp`,
  width,
  height,
  caption,
  alt,
  kind: 'screen',
})

/** Text from ecommerce.md. Stack and checkout details checked against the source. */
export const ecommerce: Project = {
  slug: 'ecommerce-platform',
  number: '01',
  name: 'E-commerce Platform',
  category: 'ShopNow, full-stack commerce',
  variant: 'screens',
  accent: '#ff7a59',
  summary:
    'A full-stack e-commerce platform designed around secure shopping experiences, product discovery, reliable checkout, and administrative management.',
  proof: 'Tested: two buyers for the last item made one order and one clean conflict.',
  introduction: [
    'A full-stack web application that provides a complete online shopping experience while addressing authentication security, inventory consistency, and reliable order processing.',
    'Customers discover products, manage shopping carts and place orders. Administrators manage products, inventory, orders and business operations.',
    'Rather than focusing only on shopping functionality, I paid particular attention to back-end reliability, security, and the challenges that arise when multiple users interact with shared inventory.',
  ],
  problem:
    'Small online shops run into technical and operational problems that need more than basic CRUD: security, data consistency and transaction management.',
  problemPoints: [
    'Customers need a convenient way to discover products in large catalogs.',
    'Unverified accounts invite fake registrations and unreliable orders.',
    'Different sign-in methods have to be managed securely.',
    'Several customers may try to buy the last item at the same moment.',
    'Repeated checkout submissions can create duplicate orders.',
    'Administrators need an efficient way to manage products, stock and orders.',
    'Shopping should feel personal, not like a static product list.',
  ],
  solution:
    'A React storefront and a Spring Boot REST API that handles authentication, authorization, business logic, products and order processing.',
  solutionPoints: [
    {
      title: 'For customers',
      detail: 'Email registration with verification, Google and Facebook sign-in, search and filtering, personalized recommendations, cart, checkout, order history and receipts.',
    },
    {
      title: 'For administrators',
      detail: 'Product management with image uploads, price, stock and shipping settings, order management with delivery information, and analytics.',
    },
  ],
  stack: ['React', 'Spring Boot', 'Java', 'Supabase', 'JWT', 'OAuth2'],
  features: [
    { title: 'Secure authentication', items: ['Email registration and verification', 'Google and Facebook OAuth2', 'JWT-based authentication', 'Role-based access control'] },
    { title: 'Product discovery', items: ['Product catalog and details', 'Search', 'Category and product filtering', 'Recommendations'] },
    { title: 'Shopping cart', items: ['Add and remove products', 'Update quantities', 'Review selected products', 'Order totals'] },
    { title: 'Checkout and orders', items: ['Checkout confirmation', 'Order creation', 'Purchase receipts', 'Order history'] },
    { title: 'Inventory management', items: ['Stock management and updates', 'Availability validation', 'Protection against overselling'] },
    { title: 'Administration', items: ['Create and update products', 'Upload product images', 'Prices and shipping costs', 'Order management', 'Business analytics'] },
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
    summary: 'Front end and back end are separate applications with clear responsibilities, and the database holds the truth about users, products, stock and orders.',
    tiers: [
      {
        title: 'React front end',
        nodes: [
          { name: 'Customer storefront', note: 'Browsing, cart, checkout' },
          { name: 'Admin dashboard', note: 'Products, orders, analytics' },
        ],
      },
      {
        title: 'Spring Boot REST API',
        nodes: [
          { name: 'Authentication and authorization', note: 'JWT, OAuth2' },
          { name: 'Products, search and recommendations' },
          { name: 'Cart, checkout and orders' },
          { name: 'Admin management' },
        ],
      },
      {
        title: 'Data and services',
        nodes: [
          { name: 'Supabase PostgreSQL', note: 'Users, products, inventory, orders' },
          { name: 'Supabase Storage', note: 'Product images' },
          { name: 'Redis (optional)', note: 'Cart, cache, counters' },
          { name: 'Google, Facebook, email', note: 'Sign-in and verification' },
        ],
      },
    ],
    flowTitle: 'What happens when someone places an order',
    flow: [
      { title: 'Claim the attempt', detail: 'The idempotency key is claimed first. A finished key returns the original order.' },
      { title: 'Re-check reality', detail: 'Current products are loaded. Inactive items or changed prices stop the order and nothing is charged.' },
      { title: 'Take the stock', detail: 'One conditional UPDATE per item, in product ID order, inside a single transaction.' },
      { title: 'Write it all or nothing', detail: 'Order, price snapshots and an order event commit together. Any failure rolls everything back.' },
      { title: 'Notify afterwards', detail: 'A background worker handles the order event and retries if it fails.' },
    ],
    source: 'Project notes, back-end README and checkout source',
  },
  technologies: [
    { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'REST API integration'] },
    { group: 'Backend', items: ['Java 21', 'Spring Boot 3.3.5', 'Spring Security', 'Spring Data JPA', 'JWT', 'OAuth2'] },
    { group: 'Database and storage', items: ['Supabase PostgreSQL', 'Supabase Storage', 'Redis'] },
    { group: 'Authentication', items: ['Google OAuth2', 'Facebook OAuth2', 'Email verification'] },
    { group: 'Deployment', items: ['Vercel (front end)', 'Render (back end)'] },
  ],
  challenges: [
    {
      title: 'Sign-in across several providers',
      detail: 'Email, Google and Facebook follow different flows, yet the experience has to stay consistent and protected resources stay limited to authorized users.',
      approach: 'Separate the authentication responsibilities, use JWT for API access, authorize on the back end and require verification for email sign-ups.',
    },
    {
      title: 'Concurrent inventory updates',
      detail: 'With one item left, two buyers can both read the same stock before either updates it. That race ends in overselling.',
      approach: 'Check and change stock inside one transaction, with an update that only succeeds while enough stock remains.',
    },
    {
      title: 'Duplicate checkout requests',
      detail: 'Repeated clicks, slow networks and retries can create the same order twice.',
      approach: 'Idempotency: submissions with the same key never create separate orders.',
    },
    {
      title: 'Protecting the APIs',
      detail: 'The API has to resist unauthorized access, invalid input and SQL injection.',
      approach: 'Request validation, parameterized queries through JPA, authentication and authorization, and secure password handling.',
    },
  ],
  decisions: [
    { title: 'Separate front end and back end', detail: 'React and Spring Boot run as two applications, for clear responsibilities and independent deployment.' },
    { title: 'JWT authentication', detail: 'API requests are authenticated without relying on a traditional server-side session for every request.' },
    { title: 'Email verification', detail: 'It reduces fake registrations and makes sure account messages can arrive.' },
    { title: 'Supabase', detail: 'Managed PostgreSQL and object storage mean less infrastructure to run.' },
    { title: 'Idempotent checkout', detail: 'A client can retry a checkout safely without creating a duplicate order.' },
    { title: 'Concurrency control', detail: 'An atomic conditional stock update stops two customers from both buying the final item.' },
    { title: 'Caching with care', detail: 'Caching products and categories saves repeated queries, as long as invalidation follows every product update.' },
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
  lessons: {
    takeaway: 'A successful e-commerce system must protect data consistency and business operations, not simply provide a visually functional shopping experience.',
    learned: [
      'Designing full-stack application architecture',
      'Integrating OAuth2 and JWT authentication',
      'Secure REST API workflows',
      'Relational database relationships',
      'Inventory concurrency problems',
      'Idempotency in transaction processing',
      'Separating business logic from presentation',
      'Deploying front end and back end independently',
      'Considering security and reliability from the start',
    ],
  },
  limitations: [
    'Automated integration and concurrency tests are not written yet.',
    'Adding to the cart does not reserve inventory.',
    'Cancelled orders still count toward purchase-based recommendations.',
  ],
  repositories: [{ label: 'Source code (front end and back end)', url: 'https://github.com/HtetShine1868/ECOM' }],
  demoUrl: '',
}
