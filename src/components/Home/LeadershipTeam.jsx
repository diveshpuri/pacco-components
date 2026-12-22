import React, { useState, useRef, useEffect } from "react";

const teamMembers = [
  {
    role: "Director",
    name: "Mr. Deep Mehta",
    video: "/videos/Mr. Deep Mehta.mp4",
    poster: "/images/l1.webp",  
  },
  {
    role: "Head-Testing & Research & Development",
    name: "Mr. Rampal Singh",
    video: "/videos/Mr Rampal.mp4",
    poster: "/images/l2.webp",
  },
  {
    role: "Factory Manager",
    name: "Mr. Salim Mandal",
    video: "/videos/Mr. Salim Mandal.mp4",
    poster: "/images/l3.webp",
  },
  {
    role: "Head - Design & NPD",
    name: "Mr. Mosaddek Ahmed",
    video: "/videos/Mr. Mosaddek Ahmed.mp4",
    poster: "/images/l4.webp",
  },
  {
    role: "Head - QA & QMS",
    name: "Mr. Arun Mehroliya",
    video: "/videos/Mr Arun.mp4",
    poster: "/images/l5.webp",
  },
  {
    role: "Head - Account & HR",
    name: "Mr. Kamal Thareja",
    video: "/videos/Mr. Kamal Thareja.mp4",
    poster: "/images/l6.webp",
  },
  {
    role: "Machining HOD Casting & CNC",
    name: "Mr. Jovish John",
    video: "/videos/Mr Jovis John.mp4",
    poster: "/images/l7.webp",
  },
];

const VideoCard = ({ member, onOpenModal }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group cursor-pointer text-center"
      onClick={() => onOpenModal(member)}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100 rounded-full mb-4 border-2 border-slate-200 shadow-sm group-hover:shadow-md group-hover:border-blue-600 transition-all">
        {/* Poster Image Only - Zero Bandwidth used on initial page load */}
        {!imgError ? (
          <img
            src={member.poster}
            alt={member.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
            <span className="text-5xl text-gray-400 select-none">👤</span>
          </div>
        )}

        {/* Clean Play Badge on Hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-blue-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
            ▶ Watch Video
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-base md:text-lg font-bold text-gray-900 group-hover:text-blue-900 transition-colors">
          {member.name}
        </h3>
        <p className="text-xs md:text-sm text-blue-700 font-medium mt-1">
          {member.role}
        </p>
      </div>
    </div>
  );
};

const LeadershipTeam = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const modalVideoRef = useRef(null);

  const openModal = (member) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setSelectedMember(null);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };

    if (selectedMember) {
      window.addEventListener("keydown", handleKeyDown);
      if (modalVideoRef.current) {
        modalVideoRef.current.muted = false;
        modalVideoRef.current.play().catch(() => {});
      }
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMember]);

  return (
    <section
      aria-labelledby="leadership-title"
      className="min-h-screen bg-white py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2
            id="leadership-title"
            className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight"
          >
            Leadership Team
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
          {teamMembers.map((member, index) => (
            <VideoCard key={index} member={member} onOpenModal={openModal} />
          ))}
        </div>
      </div>

      {/* Modal Popup with Full Audio & Video */}
      {selectedMember && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              type="button"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-blue-900 hover:bg-blue-950 rounded-full flex items-center justify-center text-white text-xl font-bold transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="aspect-video bg-black flex items-center justify-center">
              <video
                ref={modalVideoRef}
                src={encodeURI(selectedMember.video)}
                poster={selectedMember.poster}
                preload="metadata"
                className="w-full h-full object-contain"
                controls
                autoPlay
                playsInline
              />
            </div>

            <div className="p-6 bg-white">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                {selectedMember.name}
              </h3>
              <p className="text-base text-blue-700 font-medium mt-1">
                {selectedMember.role}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LeadershipTeam;