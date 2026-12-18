import React from "react";
import ProductWithButton from "./ProductWithButton";
import ProductWithoutButton from "./ProductWithoutButton";

const productData = [
  {
    title: "Maruti",
    image: "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-34/p-34.png",
    link: "/carburetors/maruti-car-carburetor-rebuild-kit",
    hasButton: true,
  },
  {
    title: "Marvel Series",
    image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0050/1.jpg",
    link: "/carburetors/marvel-apa",
    hasButton: true,
  },
  {
    title: "CCT",
    image: "/Car Rebuild Kit/CCT/BK-123V/__ART2692-copy.png",
    link: "/carburetorsrebuildkit/cct",
    hasButton: true,
  },
  {
    title: "MM-1425 Valve PCV",
    image: "/Car Rebuild Kit/MM-1425/__ART3045-copy.png",
    hasButton: false,
  },
  {
    title: "MM-3713 Needle Seat Assembly",
    image: "/Car Rebuild Kit/MM-3713/__ART3042-copy.png",
    hasButton: false,
  },
  {
    title: "MM3501Y Pilot Jet",
    image: "/Car Rebuild Kit/MM3501Y/__ART3051-copy.png",
    hasButton: false,
  },
  {
    title: "MM-3578 Booster Venturi",
    image: "/Car Rebuild Kit/MM-3578/__ART3046-copy.png",
    hasButton: false,
  },
  {
    title: "WP Series",
    image: "/Car Rebuild Kit/World PAC/3276.05 A/__ART2809-copy.png",
    link: "/carburetors/world-pac",
    hasButton: true,
  },
  {
    title: "KP-1PP Pilot Jet Kit",
    image: "/Car Rebuild Kit/KP-1PP/__ART3036-copy.png",
    hasButton: false,
  },
  {
    title: "KP-84 IV Inner Venturi Set",
    image: "/Car Rebuild Kit/KP-1PP/__ART3036-copy.png",
    hasButton: false,
  },
  {
    title: "MM-3709 Pilot Jet",
    image: "/Car Rebuild Kit/MM-309/__ART3039-copy.png",
    hasButton: false,
  },
  {
    title: "MM3522 Needdle Valve",
    image: "/Car Rebuild Kit/MM3523/__ART3055-copy.png",
    hasButton: false,
  },
  {
    title: "MMKP5MJ Main Jet Kit",
    image: "/Car Rebuild Kit/MMKP5MJ/__ART3049-copy.png",
    hasButton: false,
  },
];

// Helper: title ke numbers ko font-sans span mein wrap karta hai
const formatTitle = (title) => {
  return title.split(/(\d+)/).map((part, idx) =>
    /\d/.test(part) ? (
      <span key={idx} className="font-sans">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
};

const Carburetorrebuild = () => {
  const priorityTitles = ["Maruti", "Marvel Series", "CCT", "WP Series"];

  // Helper jo safe encoded image aur formatted title attach karta hai
  const prepareProduct = (p) => ({
    ...p,
    rawTitle: p.title,
    title: formatTitle(p.title),
    image: encodeURI(p.image),
  });

  // Priority products (With Button)
  const orderedFirst = productData
    .filter((p) => p.hasButton && priorityTitles.includes(p.title))
    .sort(
      (a, b) => priorityTitles.indexOf(a.title) - priorityTitles.indexOf(b.title)
    )
    .map(prepareProduct);

  // Baaki ke withButton products
  const remainingWithButton = productData
    .filter((p) => p.hasButton && !priorityTitles.includes(p.title))
    .map(prepareProduct);

  // Without Button products
  const withoutButton = productData
    .filter((p) => !p.hasButton)
    .map(prepareProduct);

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Carburetors Rebuilding Kit
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            Precision-engineered kits for reliable carburetor restoration.
          </p>
        </div>

        {/* Section 1: Main Products (Maruti, Marvel Series, CCT, WP Series) */}
        {orderedFirst.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 items-stretch">
            {orderedFirst.map((item, idx) => (
              <div key={idx} className="w-full flex justify-center">
                <ProductWithButton item={item} />
              </div>
            ))}
          </div>
        )}

        {/* Section 2: Other Products With Button */}
        {remainingWithButton.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 items-stretch">
            {remainingWithButton.map((item, idx) => (
              <div key={idx} className="w-full flex justify-center">
                <ProductWithButton item={item} />
              </div>
            ))}
          </div>
        )}

        {/* Section 3: Products Without Button */}
        {withoutButton.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-stretch">
            {withoutButton.map((item, idx) => (
              <div key={idx} className="w-full flex justify-center">
                <ProductWithoutButton item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Carburetorrebuild;