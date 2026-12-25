import { db } from './db.js';
import { sanitizeHtml } from './sanitize.js';

const MAIN_PAGES = [
  {
    slug: 'home',
    section: 'home',
    routePath: '/',
    sortOrder: 1,
    title: 'Home',
    metaDescription:
      'Manufacturing precision-engineered automotive components for OEM, Tier-1 Suppliers, and global aftermarket customers.',
    heroImage: '/images/hero-poster.jpg',
    content: {
      heroHeadline: 'Fueling Efficiency. Igniting Performance.',
      heroSubtitle:
        'Manufacturing Precision-engineered automotive components for OEM, Tier-1 Suppliers, and global aftermarket customers.',
      heroCtaLabel: 'Request Quote',
      heroCtaLink: '/contact',
      heroPoster: '/images/hero-poster.jpg',
    },
  },
  {
    slug: 'about',
    section: 'about',
    routePath: '/about',
    sortOrder: 2,
    title: 'About Us',
    metaDescription:
      'Learn about our heritage, engineering expertise, ISO 9001:2015 quality standards, and commitment to automotive excellence.',
    heroImage: '/images/aboutrrr.webp',
    content: {
      heading: 'About Us',
      lead: 'Precision automotive component manufacturer serving OEMs, Tier-1 suppliers, and global aftermarket customers since 1974.',
      body: 'Our facilities combine decades of manufacturing experience with modern CAD/CAM design, die casting, CNC machining, and rigorous quality validation.',
    },
  },
  {
    slug: 'carburetors',
    section: 'carburetors',
    routePath: '/products/carburetors',
    sortOrder: 3,
    title: 'Carburetors',
    metaDescription:
      'Our carburetors integrate cutting-edge air-fuel mixing for four-wheelers, two-wheelers, three-wheelers, tractors, generators, and stationary engines.',
    heroImage: '/Carburetor/Carb.png',
    content: {
      heading: 'Carburetors',
      intro:
        'Our carburetors integrate cutting-edge best-in-class, air-fuel mixing for four-wheelers, two-wheelers, three-wheelers, tractors, generators, and stationary engines.',
      items: [
        {
          title: 'Four-Wheeler Carburetors',
          image: '/Carburetor/Carb.png',
          link: '/carburetors/four-wheeler-carburetors',
        },
        {
          title: 'Three-Wheeler Carburetors',
          image: '/Carburetor/three wheeler tvs p206/1.png',
          link: '/carburetors/three-wheeler-carburetors',
        },
        {
          title: 'Two-Wheeler Carburetors',
          image: '/Carburetor/Two Wheeler Carburetors/150 cc 3.png',
          link: '/carburetors/two-wheeler-carburetors',
        },
        {
          title: 'Agricultural Carburetors',
          image: '/Carburetor/agriculture.png',
          link: '/carburetors/car-stationary-engine-carburetors',
        },
      ],
    },
  },
  {
    slug: 'carburetor-rebuild-kits',
    section: 'carburetor-rebuild-kits',
    routePath: '/products/carburetorsrebuildkit',
    sortOrder: 4,
    title: 'Carburetor Rebuilding Kits',
    metaDescription:
      'Comprehensive carburetor rebuild and repair kits including For Maruti, Marvel Series, export kits, jets, valves, and needle seat assemblies.',
    heroImage: null,
    content: {
      heading: 'Carburetor Rebuilding Kits',
      intro:
        'Precision-engineered rebuild kits and replacement components designed for reliable restoration and long service life.',
      items: [
        { title: 'For Maruti', link: '/carburetors/maruti-car-carburetor-rebuild-kit' },
        { title: 'Marvel Series', link: '/carburetors/marvel-apa' },
        { title: 'Carburetor Repair Kit for Export', link: '/carburetorsrebuildkit/export' },
      ],
    },
  },
  {
    slug: 'fuel-management',
    section: 'fuel-management',
    routePath: '/products/fuel-management',
    sortOrder: 5,
    title: 'Fuel Management Systems',
    metaDescription:
      'Fuel management systems including sediment bowls, throttle bodies, mechanical and electronic fuel pumps, and body regulator assemblies.',
    heroImage: null,
    content: {
      heading: 'Fuel Management Systems',
      intro:
        'Advanced fuel delivery and regulation components engineered for performance and durability across automotive applications.',
      items: [
        {
          title: 'Sediment Bowls',
          image: '/Sediment Bowls/FFK-01.jpg',
          link: '/products/sedimentbowls',
        },
        {
          title: 'Throttle Body',
          image: '/fuel management/throttle/TB2.png',
          link: '/products/fuel-management/throttlebody',
        },
        {
          title: 'Fuel Pump',
          image: '/Fuel Pumps/Mechanical Fuel Pump.png',
          link: '/products/fuel-pumps',
        },
        {
          title: 'Body Regulator & Casting Child Parts',
          image: '/fuel management/body/1.png',
          link: '/products/body-regulator-assembly',
        },
      ],
    },
  },
  {
    slug: 'manufacturing',
    section: 'manufacturing',
    routePath: '/manufacturing',
    sortOrder: 6,
    title: 'Manufacturing',
    metaDescription:
      'In-house Design & Tool Engineering, Die Casting & Moulding, CNC Machining, Press Shop, Assembly & Testing, and ISO 9001:2015 Quality Assurance.',
    heroImage: '/images/designtools.webp',
    content: {
      heading: 'Manufacturing Capabilities',
      intro: 'End-to-end precision manufacturing backed by ISO 9001:2015 certified quality systems.',
      capabilities: [
        {
          title: 'Design and Tool Engineering',
          image: '/images/designtools.webp',
          points: [
            'In-house CAD, EDM, CNC vertical mills, universal milling, and precision jig-fixture manufacturing.',
            'Advanced CAD/CAM software for product design, 3D modeling, tool development, and CNC programming.',
            'Advanced imported lab equipment for tool verification and repair.',
          ],
        },
        {
          title: 'Die Casting & Moulding',
          image: '/images/diemodeling.webp',
          points: [
            'High Pressure die casting machines manufacture precision zinc and aluminium automotive components with excellent dimensional accuracy and surface finish.',
            'Nylon and rubber moulding for float chambers, diaphragms, and seals.',
          ],
        },
        {
          title: 'Machining',
          image: '/images/machine.webp',
          points: [
            'Special machines for reaming, boring, drilling, and tapping dedicated to carburettor and throttle bodies.',
            'CNC vertical milling centers for high-precision features.',
            'Swiss-type multi-spindle automatics and CNC turning centers for jets, needles, valves, and atomizers.',
          ],
        },
        {
          title: 'Press Shop',
          image: '/images/pressshop.webp',
          points: [
            'Power presses manufacture precision sheet metal components, including floats, brackets, levers, and stamped parts.',
            'Manufacturing of fabricated sheet metal components TIG, MIG, projection, and spot welding for robust subassemblies.',
          ],
        },
        {
          title: 'Assembly & Testing',
          image: '/images/assembly.jpeg',
          points: [
            'Semi-automatic assembly lines with torque-controlled tightening.',
            'Flow bench testing and leak testing ensure optimum performance, reliability, and fuel efficiency.',
            'Every critical product undergoes rigorous functional and performance testing before final dispatch to ensure compliance with quality standards.',
          ],
        },
        {
          title: 'Quality Control & R&D',
          image: '/images/qualityrnd.webp',
          points: [
            'ISO 9001:2015 certified Quality Management System aligned with global automotive standards and IATF requirements.',
            'Dedicated research staff utilizing statistical process control, root-cause analysis, and continuous improvement.',
            'Dedicated calibration laboratory equipped with precision measuring instruments, for accurate inspection and calibration.',
            'Support for domestic and global buyers, suppliers, and aftermarket customers.',
          ],
        },
        {
          title: 'Testing & Validation',
          image: '/images/testingvalidation.jpeg',
          points: [
            'Comprehensive component testing for dimensional accuracy, functionality, leakage, and performance.',
            'Precision inspection and validation using advanced testing and measurement equipment.',
            'Testing protocols support reliable product performance and compliance with customer requirements.',
          ],
        },
        {
          title: 'Quality Assurance',
          image: '/images/qualitycontrol.webp',
          points: [
            'Advanced quality inspection systems ensure consistent dimensional accuracy and product conformity.',
            'Profile and precision measurement equipment support detailed component verification.',
            'Continuous monitoring, inspection records, and process controls strengthen overall product quality.',
          ],
        },
      ],
    },
  },
  {
    slug: 'rnd',
    section: 'rnd',
    routePath: '/rnd',
    sortOrder: 7,
    title: 'Research & Development',
    metaDescription:
      'Dedicated R&D capabilities covering conceptual design, prototyping, testing, validation, and collaborative engineering.',
    heroImage: '/images/qualityrnd.webp',
    content: {
      heading: 'Research & Development',
      intro:
        'Our R&D team drives continuous innovation from conceptual design and prototyping through rigorous testing and validation.',
      highlights: [
        'Conceptual design & 3D modeling',
        'Rapid prototyping & tooling',
        'Performance testing & validation',
        'Collaborative OEM engineering support',
      ],
    },
  },
  {
    slug: 'contact',
    section: 'contact',
    routePath: '/contact',
    sortOrder: 8,
    title: 'Contact Us',
    metaDescription:
      'Contact our team for product information, engineering support, OEM development, or a customized quotation.',
    heroImage: null,
    content: {
      heading: 'Contact Us',
      intro:
        'Whether you require product information, engineering support, OEM development, or a customized quotation, our team is ready to assist you. Provide your details below to help our sales team understand your requirements and respond promptly.',
      email: 'info@paccocomponents.com',
      phone: '',
      address: '',
    },
  },
];

export function seedMainPages() {
  const insert = db.prepare(`
    INSERT OR IGNORE INTO pages (
      slug, title, meta_description, hero_image, body_html, gallery,
      status, section, is_system, route_path, parent_id, sort_order,
      page_type, content_json, show_in_nav
    )
    VALUES (?, ?, ?, ?, ?, '[]', 'published', ?, 1, ?, NULL, ?, 'structured', ?, 1)
  `);

  // Upgrade previously seeded system pages that still have empty content_json.
  const backfill = db.prepare(`
    UPDATE pages
    SET page_type = 'structured',
        sort_order = ?,
        content_json = ?,
        show_in_nav = 1
    WHERE slug = ? AND is_system = 1 AND (content_json IS NULL OR content_json = '{}' OR content_json = '')
  `);

  for (const p of MAIN_PAGES) {
    const json = JSON.stringify(p.content || {});
    insert.run(
      p.slug,
      p.title,
      p.metaDescription || '',
      p.heroImage || null,
      sanitizeHtml(''),
      p.section,
      p.routePath,
      p.sortOrder,
      json,
    );
    backfill.run(p.sortOrder, json, p.slug);
  }
}
