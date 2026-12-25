
import React, { useRef, useState, useEffect, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { usePageContent } from "../../hooks/usePageContent";

// Below-the-fold components ko lazy load karein
const AboutUs = lazy(() => import("../Home/AboutUs"));
const ThirdPage = lazy(() => import("./../Home/ThirdPage"));
const WHySecond = lazy(() => import("../Home/WHySecond.jsx"));
const FourthPage = lazy(() => import("../Home/FourthPage.jsx"));

const HOME_FALLBACK = {
  heroHeadline: "Fueling Efficiency. Igniting Performance.",
  heroSubtitle:
    "Manufacturing Precision-engineered automotive components for OEM, Tier-1 Suppliers, and global aftermarket customers.",
  heroCtaLabel: "Request Quote",
  heroCtaLink: "/contact",
  heroPoster: "/images/hero-poster.jpg",
};

const Home = () => {
  const cms = usePageContent("home", HOME_FALLBACK);
  const videoRef = useRef(null);

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [showBannerText, setShowBannerText] = useState(true);

  // Hide the banner text after a few seconds; the video keeps playing
  useEffect(() => {
    const timer = setTimeout(() => setShowBannerText(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const toggleAudio = () => {
    if (videoRef.current) {
      if (videoRef.current.muted) {
        videoRef.current.muted = false;
        setIsAudioPlaying(true);

        videoRef.current.play().catch((err) => console.log(err));
      } else {
        videoRef.current.muted = true;
        setIsAudioPlaying(false);
      }
    }
  };

  return (
    <>
      <div className="relative">

        {/* Banner Video Section */}
        <section
          aria-label="Hero Banner"
          className="relative w-full h-[240px] md:h-[650px] overflow-hidden bg-slate-900"
        >

          {/* Main Auto-playing Banner Video */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={cms.heroPoster || "/images/hero-poster.jpg"}
            onError={(e) => console.error("Video Load Error:", e)}
            className="w-full h-full object-cover object-bottom"
          >
            <source src="/videos/banner-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/banner.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Volume Button */}
          <button
            onClick={toggleAudio}
            type="button"
            aria-label={isAudioPlaying ? "Mute audio" : "Unmute audio"}
            className="absolute bottom-4 left-4 p-2 rounded-full bg-black/50 text-white text-2xl hover:bg-black/75 transition z-20 cursor-pointer"
          >
            {isAudioPlaying ? <FaVolumeUp /> : <FaVolumeMute />}
          </button>

          <div className={`absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/40 z-10 transition-opacity duration-1000 ${showBannerText ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <h1 className="text-white text-lg md:text-5xl font-extrabold mb-2 md:mb-4 drop-shadow-md">
              {cms.heroHeadline}
            </h1>
            <p className="hidden md:block text-white md:text-xl max-w-2xl mb-6">
              {cms.heroSubtitle}
            </p>
            <Link to={cms.heroCtaLink || "/contact"} className="rounded bg-blue-700 px-4 py-2 md:px-6 md:py-3 text-sm md:text-base font-bold text-white hover:bg-blue-800">
              {cms.heroCtaLabel || "Request Quote"}
            </Link>
          </div>
        </section>
      </div>

      {/* Lazy loaded sections */}
      <Suspense
        fallback={
          <div className="min-h-[200px] w-full flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <AboutUs />
        <ThirdPage />
        <WHySecond />
        <FourthPage />
      </Suspense>
    </>
  );
};

export default Home;
