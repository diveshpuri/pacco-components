
import React, { useRef, useState, lazy, Suspense, useEffect } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

// Below-the-fold components ko lazy load karein
const AboutUs = lazy(() => import("../Home/AboutUs"));
const ThirdPage = lazy(() => import("./../Home/ThirdPage"));
const WHySecond = lazy(() => import("../Home/WHySecond.jsx"));
const FourthPage = lazy(() => import("../Home/FourthPage.jsx"));

const Home = () => {
  const videoRef = useRef(null);

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showBannerText, setShowBannerText] = useState(true);

  // Banner text ko starting mein ek baar show karke hide karna
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBannerText(false);
    }, 4000);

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
          className="relative w-full h-[180px] md:h-[650px] overflow-hidden bg-slate-900"
        >

          {/* Poster Image */}
          {!isVideoLoaded && (
            <img
              src="/images/bannerr.png"
              alt="Banner Loading"
              className="absolute inset-0 w-full h-full object-cover object-bottom z-0"
            />
          )}

          {/* Main Auto-playing Banner Video */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setIsVideoLoaded(true)}
            onError={(e) => console.error("Video Load Error:", e)}
            className={`w-full h-full object-cover object-bottom transition-opacity duration-500 ${
              isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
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

          {/* SEO Text Overlay */}
          <div
            className={`absolute inset-0 flex flex-col justify-center items-center text-center px-4 pointer-events-none z-10 transition-all duration-1000 ${
              showBannerText
                ? "opacity-100 visible"
                : "opacity-0 invisible"
            }`}
          >
            {/* H1 for SEO */}
            <h1 className="text-blue-500 text-xl md:text-5xl font-extrabold mb-4 drop-shadow-md">
              Fueling Efficiency. Igniting Performance.
            </h1>

            <p className="hidden md:block text-white text-sm md:text-xl max-w-2xl drop-shadow">
              Manufacturing Precision-engineered automotive components for OEM, Tier-1 Suppliers, and global aftermarket customers.
            </p>
          </div>

          {/* SEO Heading - Remains available after visual overlay disappears */}
          <h2 className="sr-only">
            Fueling Efficiency. Igniting Performance.
          </h2>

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
