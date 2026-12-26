export const profile = {
  name: 'Haris Fahim Gaba',
  role: 'Full-stack developer',
  location: 'Karachi, Pakistan',
  email: 'fahimgaba9@gmail.com',
  phone: '0334-2449599',
  phoneHref: 'tel:+923342449599',
  linkedin: 'https://www.linkedin.com/in/haris-gaba-106347359/',
  github: 'https://github.com/HarisGaba',
  resume: '/assets/Haris-Fahim-Gaba-Resume.pdf',
}

const GH = 'https://github.com/HarisGaba/'

export const featured = [
  {
    id: 'eventsphere',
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
    img: '/assets/event-sphere.jpg',
  },
  {
    id: 'smartsociety',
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
    img: '/assets/smartsociety.jpg',
    map: [
      { title: 'Admin', items: ['Flats & residents', 'Bills', 'Notices & polls', 'Staff'] },
      { title: 'Resident', items: ['Pay bills', 'Register visitors', 'Book amenities', 'Complaints'] },
      { title: 'Guard', items: ['Verify visitor QR', 'Gate logs'] },
      { title: 'Maintenance', items: ['Assigned complaints', 'Status updates'] },
    ],
  },
  {
    id: 'showroom',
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
    img: '/assets/pen-paper-website.jpg',
  },
]

export const siteFilters = ['All', 'Shopify & WordPress', 'HTML & CSS']

export const websites = [
  { name: 'Bait Al Misk', type: 'Shopify & WordPress', note: 'Shopify fragrance store', url: 'https://baitalmisk.com/', img: '/assets/baitalmisk.jpg' },
  { name: 'National Dry Cleaners', type: 'Shopify & WordPress', note: 'WordPress service business', url: 'https://nationaldrycleaners.ca/', img: '/assets/national-drycleaners.jpg' },
  { name: 'Nakhal Foods', type: 'Shopify & WordPress', note: 'Spice brand store', url: 'https://nakhalfoods.com/', img: '/assets/nakhalfoods.jpg' },
  { name: 'All Season Driving School', type: 'HTML & CSS', note: 'Lead generation site', url: 'https://allseasondrivingschool.ca/', img: '/assets/allseason.jpg' },
  { name: 'Hilton Printers', type: 'HTML & CSS', note: 'Printing company site', url: 'https://hiltonprinters.com/', img: '/assets/hiltonprinters.jpg' },
  { name: 'Appsware Technologies', type: 'HTML & CSS', note: 'App studio company site', url: 'https://appswaretech.com/', img: '/assets/appswaretech.jpg' },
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
  { group: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { group: 'Backend', items: ['ASP.NET Core MVC', 'C#', 'Node.js', 'Express', 'PHP', 'REST APIs'] },
  { group: 'Data', items: ['SQL Server', 'Entity Framework Core', 'MongoDB', 'Mongoose', 'MySQL'] },
  { group: 'CMS & e-commerce', items: ['WordPress', 'Elementor', 'Shopify', 'Shopify theme customization'] },
  { group: 'Tools', items: ['Git & GitHub', 'Visual Studio', 'VS Code', 'Vercel', 'AI-assisted debugging'] },
  { group: 'Beyond code', items: ['App Store Optimization', 'Keyword research', 'Digital marketing', 'Social media management', 'Reel and video editing', 'Graphic design'] },
]

export const experience = [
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
  { title: 'ACCP (AI), Diploma in Computer Programming', org: 'Aptech Learning', when: 'In progress, 4th semester' },
  { title: 'Intermediate', org: 'Government Degree Boys College Gulzar-e-Hijri', when: 'Completed' },
  { title: 'Matriculation', org: 'The Smart School', when: 'Completed' },
]

export const certifications = ['Digital Marketing', 'Graphic Designing']
