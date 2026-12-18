import React, { useEffect, useRef, useState } from "react";
import { Award, Globe, Target, Users, CheckCircle2 } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import SecondPage from "./SecondPage";
import ThirdPage from "./ThirdPage";
import LeadershipTeam from "../../Home/LeadershipTeam";
import ISOPage from "./ISOPage";
import FourthPage from "./FourthPage";
import FivePage from "./FivePage";
import CEOMessage from "./CEOMessage";

const OnePage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const scrollHeight =
          containerRef.current.scrollHeight - containerRef.current.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        setScrollProgress(progress);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-100 z-50">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Main Container */}
      <div
        ref={containerRef}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Hero Section */}
        <section className="py-10 md:py-10 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-lg md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Establishing Trustworthy <br />
                <span className="text-[#1E3A8A]">
                  Automotive Solutions
                </span>{" "}
                <br />
                <span className="text-gray-600">
                  Since <span className="font-sans">1997</span>
                </span>
              </h1>

              <p className="text-md md:text-lg text-gray-600 max-w-7xl mx-auto leading-relaxed">
                From <span className="font-sans">12</span>th June,{" "}
                <span className="font-sans">2025</span>, Late Mr. Chand Mehta
                once again took on the challenge and started the Fuel Management
                Product business under the trademark <strong>PACCO</strong> &{" "}
                <strong>KPACCO</strong> in his Company, Monto Motors Limited
                (MML), where earlier <span className="font-sans">50 CC</span>{" "}
                Mopeds and <span className="font-sans">100 CC</span> Motorcycles
                were manufactured. MML has exported its products to various
                cities in the USA, Spain and African Countries and has also
                captured a good share in India’s Replacement market for
                Carburettors of Maruti Suzuki{" "}
                <span className="font-sans">800 CC, 1000 CC & 1300 CC</span>{" "}
                vehicles and is now introducing carburettors for Two/Three
                Wheeler Segments for Enfield Bullet Motorcycles, Bajaj
                Motorcycles & Three Wheelers, TVS Three Wheelers, Yamaha RX100,
                Honda Activa Scooters and Enfield Bullet.
              </p>

              <br />
              <p className="text-md md:text-lg text-gray-600 max-w-7xl mx-auto leading-relaxed">
                Presently, the Company is manufacturing Carburettors, Repair
                Kits, Fuel Pumps (Electric and Manual), Sediment Bowl, Throttle
                Body along with Die Casted products in Zinc & Aluminium,
                Precision Turned Components and Sheet Metal Parts and has the
                Engineering capability to design and develop any new product in
                this category from sample or drawings.
              </p>
              <br />
              <p className="text-md md:text-lg text-gray-600 max-w-7xl mx-auto leading-relaxed">
                Today, our products are being used as aftermarket equipment for
                Mopeds, Scooters, Motorcycles, Four-Wheeled Vehicles,
                Generators, and Stationary Engines providing performance,
                reliability, and durability that lasts for miles and years.
              </p>
            </div>
          </div>
        </section>
      <FourthPage/>
        <FivePage/>
<CEOMessage/>
        <LeadershipTeam />
        <SecondPage />
        <ISOPage />
        <ThirdPage />

        {/* Global Clients */}
        <section className="py-14 md:py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                  Our Clients Around the World
                </h2>
              </div>

              <div className="max-w-4xl mx-auto">
                <p className=" text-md  md:text-lg text-gray-700 leading-relaxed">
                  Reputable distributors and wholesalers of aftermarket auto
                  spares in India and overseas rely on MML-PACCO components for
                  replacement to original-equipment applications, with
                  confidence in our ability to:
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center">
                  <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Tech Adaptive
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Quickly adaptable towards new engine technologies.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center">
                  <Globe className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">On-Time</h3>
                  <p className="text-gray-600 text-sm">
                    Scale production volume to meet just-in-time delivery
                    demands.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center">
                  <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    24/7 Support
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Dedicated Technical & Enginering Support.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center mt-8 text-lg">
              We have the capability to manufacture products as per the
              technical specifications and size of provided sample.
            </p>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-1 md:py-10 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <Target className="w-8 md:w-10 md:h-10 text-blue-600 mr-3" />
                <h2 className="text-xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                  Vision for Tomorrow
                </h2>
              </div>
              <p className="max-w-4xl mx-auto text-sm md:text-lg text-gray-700 leading-relaxed">
                As mobility trends toward cleaner combustion and hybrid
                platforms, Monto Motors Ltd is investing in R&D to:
              </p>
            </div>

            {/* Bullet points section */}
            <div className="bg-white shadow-md rounded-2xl p-8 md:p-10 max-w-4xl mx-auto">
              <ul className="space-y-6">
                <li className="flex items-start">
                  <CheckCircle2 className="md:w-7 md:h-7 w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="ml-4 text-md md:text-lg text-gray-800">
                    Develop next-generation fuel-injection and electronic
                    control systems.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="md:w-7 md:h-7 w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="ml-4 text-md md:text-lg text-gray-8000">
                    Enhance regulatory compliance for emissions and fuel
                    economy.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="md:w-7 md:h-7 w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="ml-4 text-md md:text-lg text-gray-800">
                    To become a globally trusted manufacturer of Fuel Management
                    System and Precision Automotive components through
                    continuous innovation, sustainable Manufacturing and
                    uncompromissing quality.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Company Statement */}
        <section className="py-10 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              <span className="text-blue-500 font-extrabold">
                Monto Motors Ltd.
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
              Monto Motors Ltd. is improving performance through precision,
              innovation, and relentless dedication to quality.
            </p>
          </div>
        </section>
      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default OnePage;
