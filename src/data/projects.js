/* =============================================================
   PROJECTS — single source for the home page work section and
   the /portfolio page.
   -------------------------------------------------------------
   SCREENSHOTS
   Put real captures in public/images/work/ and set `image` on the
   project (plus `imageSrcSet`, `imageAlt`). Until then the card
   shows a schematic illustration chosen by `kind`:
     dashboard · members · ledger · finance · website · store ·
     calendar · pipeline · document
   Illustrations contain no text or figures and are labelled
   "Illustration" on the card.

   CONTENT NOTE
   `description`, `impact`, `capabilities`, `badge` and `tags` are
   carried over unchanged from the previous site. `problem` is a
   one-line statement of the situation the system replaces.
   ============================================================= */

export const SPOTLIGHT = {
  id: 'baraka-lending',
  client: 'Baraka Microcredit',
  title: 'Lending platform for a microcredit business',
  summary:
    'A complete loan-management system that replaces ledgers and spreadsheets: every loan, client and repayment in one place, with a live view of where the loan book stands each morning.',
  // Only what is visible in the real product screenshot.
  features: [
    'Loan management from application to final repayment',
    'Client directory with full borrowing history',
    'Repayment tracking with overdue alerts and a collections queue',
    'Cash-flow and portfolio dashboards, daily summary',
    'Expenses, reports and staff user management',
  ],
  image: '/images/work/baraka-lending-dashboard-1600.webp',
  imageSrcSet:
    '/images/work/baraka-lending-dashboard-900.webp 900w, /images/work/baraka-lending-dashboard-1600.webp 1600w',
  imageWidth: 1600,
  imageHeight: 984,
  imageAlt:
    'Baraka Microcredit lending platform dashboard showing disbursed amounts, active loans, outstanding balance, collection rate and a twelve-month cash-flow chart',
};

export const CATEGORIES = ['All', 'Web', 'Mobile', 'Platforms', 'AI', 'Management'];

export const PROJECTS = [
  {
    id: 1,
    title: 'Church Management System',
    category: 'Management',
    tags: ['Web', 'Management'],
    kind: 'members',
    accent: '#19C39B',
    problem: 'Member records, tithes and events kept in separate books and phone lists.',
    description: 'A complete digital management platform for a congregation of 3 000+ members. Handles tithe tracking, member registration, event scheduling, cell groups, SMS/email broadcasts, and financial reporting.',
    impact: 'Reduced admin workload by 70%',
    capabilities: ['Member records', 'Contributions', 'Event planning'],
    badge: 'Live system',
  },
  {
    id: 2,
    title: 'Accounting & Finance System',
    category: 'Business platform',
    tags: ['Web', 'Platforms'],
    kind: 'ledger',
    accent: '#3B7DFF',
    problem: 'Books kept by hand, invoices typed one by one, month-end done in spreadsheets.',
    description: 'Full double-entry accounting platform with automated invoicing, multi-currency support, payroll processing, tax computation, and audit-ready financial statements.',
    impact: 'Eliminated manual bookkeeping errors',
    capabilities: ['Invoicing', 'Payroll', 'Financial statements'],
    badge: 'Enterprise',
  },
  {
    id: 3,
    title: 'SACCO Contribution System',
    category: 'Management',
    tags: ['Web', 'Management', 'Platforms'],
    kind: 'finance',
    accent: '#19C39B',
    problem: 'Savings, loans and shares tracked manually, with slow approvals and hard reporting.',
    description: 'End-to-end SACCO management with member savings, loan applications, share capital tracking, automated dividend computation, and SACCOS regulatory compliance reporting.',
    impact: 'Loan processing time: days → minutes',
    capabilities: ['Savings & loans', 'Member accounts', 'Compliance reports'],
    badge: 'Finance',
  },
  {
    id: 4,
    title: 'Premium Business Website',
    category: 'Web',
    tags: ['Web'],
    kind: 'website',
    accent: '#3B7DFF',
    problem: 'A business that customers could not find online or contact easily.',
    description: 'High-conversion corporate website with animated design system, integrated CRM lead capture, SEO optimisation, WhatsApp chat widget, and Google Analytics dashboard.',
    impact: '+200% organic enquiries in 3 months',
    capabilities: ['Online presence', 'Enquiry capture', 'Found on Google'],
    badge: 'Featured',
  },
  {
    id: 5,
    title: 'E-Commerce Platform',
    category: 'Web',
    tags: ['Web', 'Mobile'],
    kind: 'store',
    accent: '#19C39B',
    problem: 'Orders taken by phone and chat, with stock and payments reconciled by hand.',
    description: 'Full-featured online store with product catalogue, inventory management, shopping cart, M-Pesa & card payment integration, order tracking, and a seller analytics dashboard.',
    impact: '500+ orders processed at launch',
    capabilities: ['Online selling', 'Stock control', 'Order tracking'],
    badge: 'Online store',
  },
  {
    id: 6,
    title: 'School Management System',
    category: 'Management',
    tags: ['Web', 'Management'],
    kind: 'dashboard',
    accent: '#3B7DFF',
    problem: 'Enrolment, fees and results spread across files, with parents kept in the dark.',
    description: 'Comprehensive school ERP covering student enrollment, academic records, attendance tracking, fee collection with M-Pesa integration, exam results, and a parent self-service portal.',
    impact: '4 schools onboarded in year one',
    capabilities: ['Student records', 'Fee collection', 'Parent portal'],
    badge: 'Education',
  },
  {
    id: 7,
    title: 'Online Booking System',
    category: 'Web',
    tags: ['Web', 'Mobile'],
    kind: 'calendar',
    accent: '#19C39B',
    problem: 'Appointments booked by phone, double bookings and customers who never showed up.',
    description: 'Real-time appointment and reservation platform for clinics, salons, and hospitality businesses. Features calendar management, SMS reminders, prepayment, and staff scheduling.',
    impact: 'No-show rate reduced by 55%',
    capabilities: ['Appointments', 'Reminders', 'Prepayment'],
    badge: 'Online service',
  },
  {
    id: 8,
    title: 'Manufacturing Management System',
    category: 'Business platform',
    tags: ['Web', 'Platforms'],
    kind: 'pipeline',
    accent: '#3B7DFF',
    problem: 'Purchasing, production, stock and payroll each in a different tool — or none.',
    description: 'One system joining up procurement, production planning, inventory, quality control, HR & payroll, and financial accounting for a mid-size manufacturer.',
    impact: '40% reduction in inventory losses',
    capabilities: ['Production planning', 'Stock control', 'Staff & payroll'],
    badge: 'Enterprise',
  },
  {
    id: 9,
    title: 'AI Document Processor',
    category: 'AI',
    tags: ['AI', 'Web'],
    kind: 'document',
    accent: '#19C39B',
    problem: 'Staff re-typing invoices and forms into the system, line by line.',
    description: 'Intelligent OCR and natural language processing system that automatically extracts, classifies, and routes data from invoices, forms, and official documents — eliminating manual data entry.',
    impact: '90% faster document processing',
    capabilities: ['Document reading', 'Automatic filing', 'No manual entry'],
    badge: 'Smart automation',
  },
];

export default PROJECTS;
