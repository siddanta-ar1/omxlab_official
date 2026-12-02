/* ---------------------------------------------------------------------------
   Internship register: who interned at OMX Lab and what they actually built.

   Every entry matches the intern's certificate and mentor's recommendation
   (O.M.X Lab Private Limited, issued September 23, 2026). The certificate PDF
   in /public/interns is the one we issued; its number can be checked with us.
   --------------------------------------------------------------------------- */

export type Intern = {
  slug: string;
  name: string;
  role: string;
  /** Short line under the name. */
  focus: string;
  college: string;
  periodAD: string;
  periodBS: string;
  weeks: number;
  mode: string;
  project: { name: string; href: string; label: string; workSlug: string };
  mentor: string;
  /** What the intern built, in plain words. */
  built: string[];
  stack: string[];
  certificate: { number: string; issued: string; file: string };
};

const PERIOD_AD = 'June 4 – September 10, 2026';
const PERIOD_BS = 'Jestha 21 – Bhadra 25, 2083 B.S.';
const PROJECT = {
  name: 'Made in Nepal Stores',
  href: 'https://www.madeinnepalstores.com',
  label: 'madeinnepalstores.com',
  workSlug: 'madeinnepal',
};

export const INTERNS: Intern[] = [
  {
    slug: 'ankit-chaudhary',
    name: 'Ankit Chaudhary',
    role: 'Frontend Development Intern',
    focus: 'Built the storefront customers use, from the design system to checkout.',
    college: 'B.Sc. CSIT, Birendra Multiple Campus, Bharatpur',
    periodAD: PERIOD_AD,
    periodBS: PERIOD_BS,
    weeks: 14,
    mode: 'Remote',
    project: PROJECT,
    mentor: 'Siddanta Sodari, Founder & CEO',
    built: [
      'A design system and reusable component library in Tailwind CSS and TypeScript',
      'Home, category, listing and product pages with variants, filters and pagination',
      'Cart, wishlist, accounts, checkout and order tracking, wired to the store APIs',
      'Story, makers, journal, campaign, gift and customer-service pages',
      'SEO metadata, sitemap, image optimisation and Lighthouse accessibility fixes',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    certificate: { number: 'OMX/INT/2026/001', issued: 'September 23, 2026', file: '/interns/OMX-INT-2026-001_Ankit_Chaudhary.pdf' },
  },
  {
    slug: 'anmol-poudel',
    name: 'Anmol Poudel',
    role: 'Backend Development Intern',
    focus: 'Built the database and server side that run the store.',
    college: 'B.Sc. CSIT, Birendra Multiple Campus, Bharatpur',
    periodAD: PERIOD_AD,
    periodBS: PERIOD_BS,
    weeks: 14,
    mode: 'Remote',
    project: PROJECT,
    mentor: 'Siddanta Sodari, Founder & CEO',
    built: [
      'A normalised PostgreSQL schema for products, variants, accounts, carts and orders',
      'Catalogue and search APIs with filtering, sorting, pagination and indexes',
      'Authentication, cart and wishlist APIs with totals calculated on the server',
      'Orders in database transactions, shipping rules, promotions and the lucky draw',
      'A security and performance review before the production handover',
    ],
    stack: ['Next.js', 'PostgreSQL', 'SQL', 'REST APIs'],
    certificate: { number: 'OMX/INT/2026/002', issued: 'September 23, 2026', file: '/interns/OMX-INT-2026-002_Anmol_Poudel.pdf' },
  },
];
