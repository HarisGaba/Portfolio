export const profile = {
  name: 'Haris Fahim Gaba',
  role: 'Full-stack developer',
  location: 'Karachi, Pakistan',
  email: 'fahimgaba9@gmail.com',
  phone: '0334-2449599',
  phoneHref: 'tel:+923342449599',
  linkedin: 'https://www.linkedin.com/in/haris-gaba-106347359/',
  github: 'https://github.com/HarisGaba',
  photo: '/assets/haris.jpg',
  resume: '/assets/Haris-Fahim-Gaba-Resume.pdf',
}

export const about = {
  lead: 'I’m Haris Fahim Gaba, a full-stack developer based in Karachi. I build MERN and ASP.NET Core web applications, Shopify and WordPress stores, and websites for real businesses.',
  more: 'I work as a Junior ASO Manager at Appsware Technologies while studying for the ACCP (AI) diploma at Aptech Learning, so I think about how people find a product as well as how it is built. I also run social media pages for brands.',
}

const GH = 'https://github.com/HarisGaba/'

export const featured = [
  {
    id: 'eventsphere',
    slug: 'eventsphere-event-management-platform',
    seoTitle: 'EventSphere: MERN Event Management Platform',
    seoDescription:
      'EventSphere is a MERN stack event and expo management platform with drag-and-drop booth booking, QR-code PDF passes and role-based dashboards.',
    name: 'EventSphere',
    kind: 'Event and expo management platform',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'JWT'],
    summary:
      'A MERN platform where organizers run expos, exhibitors book booths, and attendees register and get their passes.',
    points: [
      'Booth booking on a drag-and-drop floor plan',
      'QR-code PDF passes that can be verified at the gate',
      'Separate dashboards for admins, exhibitors and attendees, with analytics',
      'JWT login with email OTP password recovery',
    ],
    live: 'https://event-display-frontend.vercel.app/',
    code: GH + 'E-project-4th-semester-Event-Sphere',
    img: '/assets/event-sphere.webp',
  },
  {
    id: 'smartsociety',
    slug: 'smartsociety-housing-management-system',
    seoTitle: 'SmartSociety: ASP.NET Core Housing Society System',
    seoDescription:
      'SmartSociety is an ASP.NET Core MVC housing society management system with billing, QR visitor passes, complaints and four role-based portals.',
    name: 'SmartSociety',
    kind: 'Housing society management system',
    stack: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Identity', 'QuestPDF'],
    summary:
      'One system for a residential society, with a separate portal for each role: admin, resident, guard and maintenance staff.',
    points: [
      'Monthly maintenance bills with downloadable PDF invoices',
      'Visitor passes with QR codes, checked by guards at the gate',
      'Complaints, amenity booking, polls, notices and emergency alerts',
      'Role-based access with ASP.NET Core Identity',
    ],
    live: 'http://smartsociety.runasp.net/',
    code: GH + 'SmartSociety',
    img: '/assets/smartsociety.webp',
    map: [
      { title: 'Admin', items: ['Flats & residents', 'Bills', 'Notices & polls', 'Staff'] },
      { title: 'Resident', items: ['Pay bills', 'Register visitors', 'Book amenities', 'Complaints'] },
      { title: 'Guard', items: ['Verify visitor QR', 'Gate logs'] },
      { title: 'Maintenance', items: ['Assigned complaints', 'Status updates'] },
    ],
  },
  {
    id: 'showroom',
    slug: 'vehicle-showroom-management-system',
    seoTitle: 'Vehicle Showroom: ASP.NET Core Sales System',
    seoDescription:
      'A vehicle showroom web app in ASP.NET Core MVC and SQL Server: online catalogue, checkout, service booking, inventory, billing and invoices.',
    name: 'Vehicle Showroom',
    kind: 'Showroom sales and service system',
    stack: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Identity', 'Bootstrap'],
    summary:
      'A car showroom web app with a customer storefront on one side and an admin and employee panel on the other.',
    points: [
      'Customers browse vehicles, add to cart, check out and track orders',
      'Service requests booked online and handled by staff',
      'Inventory, sales orders, billing and printable invoices',
      'Admin, employee and customer roles with account lockout',
    ],
    code: GH + 'E-project-3rd-semester-Car-showroom-',
    map: [
      { title: 'Storefront', items: ['Vehicle catalogue', 'Cart & checkout', 'Order tracking', 'Service booking'] },
      { title: 'Admin panel', items: ['Vehicles', 'Sales & service orders', 'Billing & invoices', 'Customers & employees'] },
    ],
  },
  {
    id: 'penpaper',
    slug: 'pen-and-paper-ecommerce-store',
    seoTitle: 'Pen & Paper: PHP and MySQL E-commerce Store',
    seoDescription:
      'Pen & Paper is a stationery e-commerce store in PHP and MySQL with cart, checkout, order tracking, reviews and a full admin panel.',
    name: 'Pen & Paper',
    kind: 'Stationery e-commerce store with admin panel',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5', 'CSS3'],
    summary:
      'An online store for stationery and office supplies, with a customer storefront and a separate admin panel to run the shop.',
    points: [
      'Customers browse by category, add to cart, check out and track their orders',
      'Customer accounts with registration, login, profile and product reviews',
      'Admin panel for products, categories, orders and customer reviews',
      'Employee accounts with their own order and profile pages',
    ],
    live: 'https://pen-paper-project.freedev.app/',
    code: GH + 'e-project-2nd-semester',
    img: '/assets/pen-paper-website.webp',
  },
  {
    id: 'rashanmart',
    slug: 'rashanmart-grocery-order-portal',
    seoTitle: 'RashanMart: Grocery Order Portal with POS',
    seoDescription:
      'RashanMart is a grocery order portal for a Karachi supplier, built in React and Supabase with an admin panel, PDF invoices, stock reports and a POS.',
    name: 'RashanMart',
    kind: 'Grocery order portal with admin panel and POS',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Vite'],
    summary:
      'An ordering system for a grocery supplier in Jodia Bazaar, Karachi. Customers order online, and the shop runs its orders, stock and sales from one place.',
    points: [
      'Customers order rice, pulses, spices and more by weight or piece, in English or Urdu',
      'Delivery details with location sharing, and an app that installs on the phone',
      'Admin panel to price orders and save, print or share PDF invoices',
      'Point of sale with daily sales totals, item rates and commission',
      'Stock, customer and purchase reports, with page permissions for each staff member',
    ],
    live: 'https://rashanmart.com/',
    img: '/assets/rashanmart.webp',
    more: {
      title: 'Behind the counter',
      img: '/assets/rashanmart-pos.webp',
      url: 'https://rashanmart.com/pos',
      alt: 'RashanMart point of sale: Total Summary page with customers, sales, cash and balance',
    },
    map: [
      { title: 'Customer', items: ['Browse the product list', 'Place an order', 'Share location'] },
      { title: 'Admin panel', items: ['Orders & pricing', 'PDF invoices', 'Product catalogue', 'Customers'] },
      { title: 'Point of sale', items: ['Billing', 'Item rates', 'Total summary', 'Commission'] },
      { title: 'Reports', items: ['Daily expenses', 'Stock', 'Customer ledger', 'Purchases'] },
    ],
  },
]

export const websites = [
  { name: 'Bait Al Misk', type: 'Shopify & WordPress', note: 'Shopify fragrance store', url: 'https://baitalmisk.com/', img: '/assets/baitalmisk.webp' },
  { name: 'National Dry Cleaners', type: 'Shopify & WordPress', note: 'WordPress service business', url: 'https://nationaldrycleaners.ca/', img: '/assets/national-drycleaners.webp' },
  { name: 'Nakhal Foods', type: 'Shopify & WordPress', note: 'Spice brand store', url: 'https://nakhalfoods.com/', img: '/assets/nakhalfoods.webp' },
  { name: 'All Season Driving School', type: 'HTML & CSS', note: 'Lead generation site', url: 'https://allseasondrivingschool.ca/', img: '/assets/allseason.webp' },
  { name: 'Hilton Printers', type: 'HTML & CSS', note: 'Printing company site', url: 'https://hiltonprinters.com/', img: '/assets/hiltonprinters.webp' },
  { name: 'Appsware Technologies', type: 'HTML & CSS', note: 'App studio company site', url: 'https://appswaretech.com/', img: '/assets/appswaretech.webp' },
]

export const services = [
  {
    id: 'web-apps',
    title: 'Web applications',
    summary: 'Custom systems for businesses: admin panels, portals, booking and management software.',
    items: ['MERN or ASP.NET Core build', 'Role-based logins and dashboards', 'Database design and reports', 'Deployment and handover'],
  },
  {
    id: 'stores',
    title: 'Websites and online stores',
    summary: 'Business websites and Shopify or WordPress stores that are fast, mobile friendly and easy to update.',
    items: ['Shopify and WordPress setup', 'Theme customization', 'Product and page setup', 'Basic SEO and speed fixes'],
  },
  {
    id: 'social',
    title: 'Social media management',
    summary: 'I run Instagram, Facebook and TikTok pages for brands, from planning the month to posting and reporting.',
    items: ['Monthly content calendar', 'Reels edited from your footage, with captions', 'AI video and graphic posts', 'Captions, hashtags and scheduling', 'Page setup and profile optimization', 'Monthly performance report'],
  },
]

export const skills = [
  { group: 'Frontend', note: 'The screens people use: responsive, clear and quick to load.', items: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { group: 'Backend', note: 'The logic behind them: logins, roles, orders, bills and APIs.', items: ['ASP.NET Core MVC', 'C#', 'Node.js', 'Express', 'PHP', 'REST APIs'] },
  { group: 'Data', note: 'Relational and document databases, modelled around the business.', items: ['SQL Server', 'Entity Framework Core', 'MongoDB', 'Mongoose', 'MySQL'] },
  { group: 'CMS & e-commerce', note: 'Stores and sites that owners can update themselves.', items: ['WordPress', 'Elementor', 'Shopify', 'Shopify theme customization'] },
  { group: 'Tools', note: 'What I use to write, version, debug and ship the work.', items: ['Git & GitHub', 'Visual Studio', 'VS Code', 'Vercel', 'MonsterASP', 'UptimeRobot', 'Claude Code', 'AI-assisted debugging'] },
  { group: 'Beyond code', note: 'Getting the finished product found, from app stores to social pages.', items: ['App Store Optimization', 'Keyword research', 'SEO', 'Digital marketing', 'Social media management', 'Reel and video editing', 'AI image and video generation', 'Graphic design'] },
]

export const experience = [
  {
    title: 'Freelance Full-Stack Web Developer',
    org: 'Self-employed',
    when: 'Ongoing',
    where: 'Remote',
    points: [
      'Built a customer order portal for a grocery and ration supplier, with online ordering, an admin panel and a point-of-sale system.',
      'Developing a business website for Gaba National in Next.js, deployed on Vercel.',
      'Redesigned and launched hiltonprinters.com for a Karachi printing and packaging company, with on-page SEO.',
      'Built and customized WordPress and Shopify sites for small businesses.',
      'Created AI-generated promotional reels and social media videos for retail clients.',
    ],
  },
  {
    title: 'Junior ASO Manager',
    org: 'Appsware Technologies',
    when: 'Nov 2025 – Present',
    where: 'Karachi',
    points: [
      'Research high-value search terms to improve app ranking and visibility on Google Play.',
      'Apply keyword findings to app listings to support higher search rankings.',
      'Track keyword performance over time to find new ranking opportunities.',
    ],
  },
]

export const education = [
  { title: 'ACCP (AI), Diploma in Computer Programming', org: 'Aptech Learning', when: 'In progress, 5th semester' },
  { title: 'Intermediate', org: 'Government Degree Boys College Gulzar-e-Hijri', when: 'Completed' },
  { title: 'Matriculation', org: 'The Smart School', when: 'Completed' },
]

export const certifications = ['Digital Marketing', 'Graphic Designing']
