// The real site's top-level sections, matching what's actually in the
// Navbar and Footer (src/components/Navbar.jsx, src/components/Footer.jsx).
// "existingPages" are the hand-built React pages already in the codebase --
// they're shown in the admin for reference only and can't be edited here.
// New CMS pages are filed under one of these section keys so they sit
// alongside their real-world counterpart instead of floating in a flat list.
//
// This list is intentionally the main nav sections, not every legacy
// product sub-page (there are 25+ one-off routes like specific carburetor
// model pages) -- add more entries here if a section is missing one you
// care about. Keep this in sync with server/siteSections.js: the server
// only needs the keys, but both files list the same sections.
export const SITE_SECTIONS = [
  {
    key: "home",
    label: "Home",
    existingPages: [{ title: "Homepage", path: "/" }],
  },
  {
    key: "about",
    label: "About Us",
    existingPages: [{ title: "About Us", path: "/about" }],
  },
  {
    key: "carburetors",
    label: "Products \u2014 Carburetors",
    existingPages: [{ title: "Carburetors overview", path: "/products/carburetors" }],
  },
  {
    key: "carburetor-rebuild-kits",
    label: "Products \u2014 Carburetor Rebuilding Kits",
    existingPages: [
      { title: "Carburetor Rebuilding Kits", path: "/products/carburetorsrebuildkit" },
    ],
  },
  {
    key: "fuel-management",
    label: "Products \u2014 Fuel Management Systems",
    existingPages: [{ title: "Fuel Management Systems", path: "/products/fuel-management" }],
  },
  {
    key: "manufacturing",
    label: "Manufacturing",
    existingPages: [{ title: "Manufacturing", path: "/manufacturing" }],
  },
  {
    key: "rnd",
    label: "Research & Development",
    existingPages: [{ title: "R&D", path: "/rnd" }],
  },
  {
    key: "contact",
    label: "Contact",
    existingPages: [{ title: "Contact", path: "/contact" }],
  },
  {
    key: "general",
    label: "General / Other",
    existingPages: [],
  },
];

export const SECTION_KEYS = SITE_SECTIONS.map((s) => s.key);

export function sectionLabel(key) {
  return SITE_SECTIONS.find((s) => s.key === key)?.label || key;
}
