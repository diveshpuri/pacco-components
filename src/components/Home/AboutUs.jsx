import React from "react";

const AboutUs = () => {
  return (
    <section aria-labelledby="our-story-title" className="py-8">
      <div className="w-full max-w-[1536px] mx-auto px-1 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-4">
          <h2
            id="our-story-title"
            className="text-2xl md:text-start text-center md:text-6xl font-bold text-blue-900 mb-4 md:ml-8 tracking-tight"
          >
            OUR STORY
          </h2>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-2 items-stretch">
            {/* Content Section */}
            <article className="flex flex-col justify-between bg-white text-justify">
              <p className="text-md md:text-xl leading-relaxed p-6 text-gray-800">
                In <span className="font-sans font-medium">1964</span>, Late Mr.
                Chand Mehta, with the support of his partner, laid the
                foundation of Trademark PACCO. Since then, PACCO has built a
                strong legacy in precision fuel-delivery technology and
                high-quality automotive components. The journey began with the
                development of Carburettor Repair Kits and Carburettors for a
                wide range of motorcycles, scooters, mopeds, and automobiles.
                The first Carburettor was developed for the Yezdi (Jawa)
                Motorcycle <span className="font-sans font-medium">250 CC</span>{" "}
                and became an OEM product. Over the years, PACCO products were
                supplied for various OEM and replacement-market applications,
                including Gujrat Narmada Scooters, Atlas Mopeds, Avanti Mopeds,
                LML Scooters, Cosmo Motorcycles, Hindustan Motors Lancer, and
                Enfield Bullet{" "}
                <span className="font-sans font-medium">350 CC</span> for the
                Indian Army. PACCO also expanded its international presence,
                exporting products to the USA, UK, Europe, Taiwan, and other
                markets, including the successful export of more than{" "}
                <span className="font-sans font-medium">8,00,000</span>{" "}
                Carburettors to Minsk, Belarus for Motovelo Motorcycles.
              </p>

              <div className="p-8 pt-0">
                <a
                  href="/about"
                  className="inline-block px-6 py-2 bg-blue-900 text-white font-bold rounded-lg shadow-md hover:bg-blue-950 transition duration-300"
                >
                  Know More
                </a>
              </div>
            </article>

            {/* Image Section */}
            <div className="flex flex-col items-center justify-center">
              <div className="h-[280px] lg:h-[460px] w-full relative overflow-hidden">
                <img
                  src="/images/chand mehta.webp"
                  alt="PACCO Founder Late Mr. Chand Mehta"
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Image Caption */}
              <p className="text-lg md:text-xl font-semibold text-blue-900 text-center mt-3 mb-5">
                Late Mr. Chand Mehta
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
