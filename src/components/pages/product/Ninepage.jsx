// Ninepage.jsx
import React from "react";
import ProductWithButton from "./ProductWithButton";
import ProductWithoutButton from "./ProductWithoutButton";

const centerProducts = [
  {
    title: "GMM3158",
    image: "/Car Rebuild Kit/GMM3158/__ART3057-copy.png",
    hasButton: false,
  },
  {
    title: "MM-3567",
    image: "/Car Rebuild Kit/MM-3567/__ART3034-copy.png",
    hasButton: false,
  },
];

// helper: wraps numbers in serif span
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

const Ninepage = () => {
  return (
    <section className="   px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Centeblue Products in one line */}
        <div className="flex justify-center gap-8 flex-nowrap">
          {centerProducts.map((item, idx) => {
            const formattedItem = {
              ...item,
              rawTitle: item.title,
              title: formatTitle(item.title),
              image: encodeURI(item.image),
            };
            return item.hasButton ? (
              <ProductWithButton key={idx} item={formattedItem} />
            ) : (
              <ProductWithoutButton key={idx} item={formattedItem} />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Ninepage;