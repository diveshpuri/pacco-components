// Server-side copy of src/admin/siteSections.js -- only the keys are
// needed here, to validate the `section` field on incoming page payloads.
// Keep this list of keys in sync with the client file if sections change.
export const SECTION_KEYS = [
  "home",
  "about",
  "carburetors",
  "carburetor-rebuild-kits",
  "fuel-management",
  "manufacturing",
  "rnd",
  "contact",
  "general",
];
