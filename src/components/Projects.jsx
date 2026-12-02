import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    id: 'cms',
    label: 'CMS / Shopify & E-Commerce',
    description: 'Storefront and business websites built and customized for real-world brands.',
    projects: [
      {
        title: 'National Dry Cleaners',
        url: 'https://nationaldrycleaners.ca/',
        img: '/assets/national-drycleaners.jpg',
        desc: 'Cleaning and laundry services website with service-led content and conversion-focused booking paths.',
        tags: ['WordPress', 'E-Commerce', 'Business Website'],
      },
      {
        title: 'Bait Al Misk',
        url: 'https://baitalmisk.com/',
        img: '/assets/baitalmisk.jpg',
        desc: 'Premium attar and fragrance storefront showcasing handcrafted halal products delivered across Pakistan.',
        tags: ['Shopify', 'E-Commerce', 'Responsive UI'],
      },
      {
        title: 'Nakhal Foods',
        url: 'https://nakhalfoods.com/',
        img: '/assets/nakhalfoods.jpg',
        desc: 'Authentic spice brand website presenting products, deals, and farm-to-table brand story clearly.',
        tags: ['CMS', 'E-Commerce', 'Responsive UI'],
      },
    ],
  },
  {
    id: 'html',
    label: 'HTML & CSS Development',
    description: 'Responsive frontend work with clean layouts and business-first presentation.',
    projects: [
      {
        title: 'All Season Driving School',
        url: 'https://allseasondrivingschool.ca/',
        img: '/assets/allseason.jpg',
        desc: 'Driving school website with service pages, pricing, packages, testimonials, and lead-generation flows.',
        tags: ['HTML5', 'CSS3', 'Responsive Design'],
      },
      {
        title: 'Hilton Printers',
        url: 'https://hiltonprinters.com/',
        img: '/assets/hiltonprinters.jpg',
        desc: 'Printing and packaging solutions website covering services, portfolio, and client contact.',
        tags: ['HTML5', 'CSS3', 'Business UI'],
      },
      {
        title: 'Appsware Technologies',
        url: 'https://appswaretech.com/',
        img: '/assets/appswaretech.jpg',
        desc: 'Top-ranked Android app engineering firm presenting services, team, vision, and client portfolio.',
        tags: ['HTML5', 'CSS3', 'Business Website'],
      },
    ],
  },
  {
    id: 'react',
    label: 'React & Tailwind',
    description: 'Modern component-based frontend development using React and Tailwind CSS.',
    projects: [
      {
        title: 'Usmania Jewellers',
        url: 'https://usmaniajewellers.com/',
        img: '/assets/usmaniajewellers.jpg',
        desc: 'Premium jewellery storefront built with React and Tailwind, focused on timeless craftsmanship and product discovery.',
        tags: ['React', 'Tailwind CSS', 'E-Commerce'],
      },
      {
        title: 'EventSphere — Event & Expo Platform',
        url: 'https://event-display-frontend.vercel.app/',
        github: 'https://github.com/HarisGaba/E-project-4th-semester-Event-Sphere',
        img: '/assets/event-sphere.jpg',
        desc: 'Full-stack MERN platform for events and expos: booth booking with drag-and-drop floor plans, QR-code PDF passes, exhibitor and attendee dashboards, JWT auth with email OTP password reset, and an admin analytics panel.',
        tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'JWT'],
      },
      {
        title: 'React + More',
        url: '#',
        img: null,
        desc: 'Additional React projects in progress. Will be added soon.',
        tags: ['React', 'Tailwind CSS', 'Frontend'],
        comingSoon: true,
      },
    ],
  },
  {
    id: 'dotnet',
    label: '.NET & SQL Server',
    description: 'Backend applications and data-driven systems built with ASP.NET Core and SQL Server.',
    projects: [
      {
        title: 'SmartSociety — Housing Society Management',
        url: null,
        github: 'https://github.com/HarisGaba/SmartSociety',
        img: null,
        cover: { from: '#1e3a8a', to: '#2563eb', icon: '🏢', label: 'ASP.NET Core MVC' },
        desc: 'Society management system with 4 role-based portals (Admin, Resident, Guard, Maintenance): flats and residents, maintenance bills with PDF invoices, visitor passes with QR codes, complaints, amenity booking, polls, notices, emergency alerts and in-app notifications.',
        tags: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Identity', 'QuestPDF'],
      },
      {
        title: 'Vehicle Showroom Management System',
        url: null,
        github: 'https://github.com/HarisGaba/E-project-3rd-semester-Car-showroom-',
        img: null,
        cover: { from: '#0f172a', to: '#334155', icon: '🚗', label: 'ASP.NET Core MVC' },
        desc: 'Car showroom web app with a customer storefront (browse vehicles, cart, checkout, order tracking, service requests) and an Admin/Employee panel for inventory, sales and service orders, billing and invoices, customers and employee management.',
        tags: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Identity', 'Bootstrap'],
      },
    ],
  },
  {
    id: 'php',
    label: 'PHP & MySQL',
    description: 'Server-side web applications built with core PHP and MySQL.',
    projects: [
      {
        title: 'Pen & Paper — Website',
        url: 'https://penandpaper.freehosting.dev/index.php',
        img: '/assets/pen-paper-website.jpg',
        desc: 'Full e-commerce storefront for a premium stationery and office supplies brand — featuring category browsing, featured products, customer reviews, and a complete checkout flow.',
        github: 'https://github.com/HarisGaba/e-project-2nd-semester',
        tags: ['PHP', 'MySQL', 'Bootstrap', 'E-Commerce'],
      },
      {
        title: 'Pen & Paper — Admin Panel',
        url: 'https://penandpaper.freehosting.dev/index.php',
        img: '/assets/pen-paper-admin.jpg',
        desc: 'Custom admin dashboard for Pen & Paper with user management, order tracking, product CRUD, categories, employees, and reviews — all connected to a MySQL database.',
        github: 'https://github.com/HarisGaba/e-project-2nd-semester',
        tags: ['PHP', 'MySQL', 'Bootstrap', 'Admin Panel'],
      },
      {
        title: 'More PHP Projects',
        url: '#',
        img: null,
        desc: 'Additional PHP projects will be added here soon.',
        tags: ['PHP', 'MySQL'],
        comingSoon: true,
      },
    ],
  },
  {
    id: 'aso',
    label: 'ASO Work Example',
    description: 'App discovery research using Google Play top-chart ranking signals.',
    projects: [
      {
        title: 'Google Play Top Charts',
        url: 'https://play.google.com/store/apps?hl=en-us',
        img: '/assets/aso-google-play.jpg',
        desc: 'Live Google Play top-chart view used for ranking analysis, category visibility, and competitor keyword research.',
        tags: ['ASO', 'Google Play', 'Keyword Research'],
      },
      {
        title: 'ASO Research — Coming Soon',
        url: '#',
        img: null,
        desc: 'Detailed case study on keyword ranking improvements and metadata optimization results. Coming soon.',
        tags: ['ASO', 'Competitor Research', 'App Growth'],
        comingSoon: true,
      },
      {
        title: 'App Performance Analysis',
        url: '#',
        img: null,
        desc: 'App store performance tracking, visibility metrics, and install conversion analysis. Coming soon.',
        tags: ['ASO', 'Analytics', 'App Store'],
        comingSoon: true,
      },
    ],
  },
]

// Inject scroll keyframe once
function injectScrollAnim() {
  if (document.getElementById('img-scroll-anim')) return
  const s = document.createElement('style')
  s.id = 'img-scroll-anim'
  s.textContent = `
    @keyframes imgScrollDown {
      0%   { object-position: top center; }
      45%  { object-position: bottom center; }
      55%  { object-position: bottom center; }
      100% { object-position: top center; }
    }
  `
  document.head.appendChild(s)
}

function Card({ p, inView, i }) {
  const [hov, setHov] = useState(false)
  useEffect(() => { injectScrollAnim() }, [])

  const isLive = !!p.url && p.url !== '#'
  const primaryHref = isLive ? p.url : p.github
  const domain = isLive
    ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '').replace(/\/index\.php$/, '')
    : 'github.com'

  // Coming Soon card
  if (p.comingSoon) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: i * 0.07 }}
        style={{
          background: '#f8f9fc',
          border: '1.5px dashed #d1d5db',
          borderRadius: 14,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 340,
        }}
      >
        {/* Placeholder image area */}
        <div style={{
          height: 210, background: '#f0f4ff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 10, flexShrink: 0,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: '#dbeafe',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22,
          }}>🔧</div>
          <span style={{
            fontSize: 11, fontWeight: 600, color: '#93c5fd',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>Coming Soon</span>
        </div>

        <div style={{ padding: '1.2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#9ca3af', margin: '0 0 0.45rem' }}>{p.title}</h3>
          <p style={{ fontSize: 13, color: '#c4c9d4', lineHeight: 1.6, margin: '0 0 1rem', flex: 1 }}>{p.desc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {p.tags.map(t => (
              <span key={t} style={{
                fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 5,
                background: '#f3f4f6', border: '1px solid #e5e7eb', color: '#9ca3af',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </motion.article>
    )
  }

  // Real project card
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.07 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff',
        border: `1.5px solid ${hov ? '#93c5fd' : '#e4e8f0'}`,
        borderRadius: 14,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.2s, transform 0.22s, box-shadow 0.22s',
        transform: hov ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hov ? '0 14px 44px rgba(37,99,235,0.12)' : '0 2px 8px rgba(0,0,0,0.05)',
        cursor: 'default',
      }}
    >
      {/* Screenshot — full tall image, scrolls on hover */}
      <a href={primaryHref} target="_blank" rel="noreferrer"
        style={{ display: 'block', textDecoration: 'none', flexShrink: 0 }}>
        <div style={{ height: 210, overflow: 'hidden', position: 'relative', background: '#e8f0fe' }}>
          {p.img ? (
            <img
              src={p.img}
              alt={p.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                display: 'block',
                animation: hov ? 'imgScrollDown 7s ease-in-out infinite' : 'none',
              }}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              background: `linear-gradient(135deg, ${p.cover?.from || '#1e3a8a'} 0%, ${p.cover?.to || '#2563eb'} 100%)`,
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: '1.4rem', boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.12,
                backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }} />
              <div style={{
                fontSize: 30, marginBottom: 10, position: 'relative',
                transform: hov ? 'scale(1.08)' : 'scale(1)', transition: 'transform 0.25s',
              }}>{p.cover?.icon}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: '#fff', lineHeight: 1.25, position: 'relative', maxWidth: '85%' }}>
                {p.title.split(' — ')[0]}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 6, position: 'relative' }}>
                {p.cover?.label}
              </div>
            </div>
          )}
          <div style={{
            position: 'absolute', inset: 0,
            background: hov ? 'rgba(37,99,235,0.03)' : 'transparent',
            transition: 'background 0.2s',
          }} />
          {/* Domain badge */}
          <div style={{
            position: 'absolute', bottom: 10, left: 10,
            background: 'rgba(255,255,255,0.93)', backdropFilter: 'blur(6px)',
            border: '1px solid #e4e8f0', borderRadius: 5,
            padding: '3px 9px', fontSize: 10, color: '#6b7280', fontWeight: 500,
          }}>{domain}</div>
          {/* Arrow */}
          <div style={{
            position: 'absolute', top: 10, right: 10,
            width: 30, height: 30, borderRadius: '50%',
            background: '#2563eb', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700,
            opacity: hov ? 1 : 0,
            transform: hov ? 'scale(1)' : 'scale(0.6)',
            transition: 'opacity 0.2s, transform 0.2s',
          }}>↗</div>
        </div>
      </a>

      {/* Body */}
      <div style={{ padding: '1.2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 0.45rem', letterSpacing: '-0.01em' }}>{p.title}</h3>
        <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6, margin: '0 0 1rem', flex: 1 }}>{p.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.85rem' }}>
          {p.tags.map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 5,
              background: '#f0f7ff', border: '1px solid #dbeafe', color: '#2563eb',
            }}>{t}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {isLive && (
            <a href={p.url} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 12, fontWeight: 600,
              color: hov ? '#2563eb' : '#9ca3af',
              textDecoration: 'none', transition: 'color 0.15s',
            }}>
              {p.github ? 'Live demo' : 'Visit site'} <span style={{ fontSize: 13 }}>↗</span>
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 12, fontWeight: 600,
              color: hov ? '#111827' : '#9ca3af',
              textDecoration: 'none', transition: 'color 0.15s',
            }}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              View code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref}
      style={{ padding: '6rem 2rem', background: '#f8f9fc', borderTop: '1px solid #e4e8f0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} style={{ marginBottom: '3.5rem' }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#2563eb', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Selected work</p>
          <h2 style={{ fontFamily: "'Lora',Georgia,serif", fontSize: 'clamp(1.6rem,3vw,2.3rem)', fontWeight: 500, color: '#111827', letterSpacing: '-0.01em', lineHeight: 1.2, margin: '0 0 0.75rem' }}>
            Projects & websites
          </h2>
          <p style={{ fontSize: 15, color: '#9ca3af', maxWidth: 520 }}>
            Real work across storefronts, HTML sites, MERN and .NET apps, and backend systems. Hover a card to scroll through the full page.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {categories.map((cat) => (
            <div key={cat.id}>
              <div style={{ marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid #e4e8f0' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '0 0 3px', letterSpacing: '-0.01em' }}>{cat.label}</h3>
                <p style={{ fontSize: 13, color: '#9ca3af', margin: 0 }}>{cat.description}</p>
              </div>
              {/* Always 3 columns */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '1rem',
              }}>
                {cat.projects.map((p, i) => (
                  <Card key={p.title} p={p} inView={inView} i={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
