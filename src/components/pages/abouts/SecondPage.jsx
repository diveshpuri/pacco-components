import React, { useState } from "react";
import {
  Calendar,
  Award,
  Factory,
  Target,
  CheckCircle2,
  ChevronRight,
  Building2,
} from "lucide-react";

const SecondPage = () => {
  const [hoveblueCard, setHoveblueCard] = useState(null);

  const heritageItems = [
    {
      year: <span className="font-sans">1964</span>,
      icon: <Building2 className="w-5 h-5 text-gray-600" />,
      title: "Foundation",
      desc: (
        <>
          The foundation for the PACCO trademark was laid in <span className="font-sans">1964</span>, marking the
          beginning of its legacy and brand identity by Mr. Chand Mehta and his
          associates.
        </>
      ),
    },
    {
      icon: <Factory className="w-5 h-5 text-gray-600" />,
      title: "Two- and four-wheelers",
      desc: (
        <>
          Expertise in manufacturing of Carburettor, its repair kits and spares
          for two- and four wheelers.
        </>
      ),
    },
    {
      icon: <Target className="w-5 h-5 text-gray-600" />,
      title: "Popular motorcycle and car models.",
      desc: "Expertise into mechanical and electrical fuel pumps manufacturing for popular motorcycle and car models. ",
    },
  ];

  const certifications = [
    {
      icon: <CheckCircle2 className="w-6 h-6 text-blue-600" />,
      title: (
        <>
        An ISO 9001:2015 Certified Company
        </>
      ),
      subtitle: <> March <span className="font-sans">2026</span> </>,
      subtitleColor: "text-blue-600",
      desc: (
        <>
        We are an  ISO <span className="font-sans">9001:2015</span>  certified company committed to maintain international quality standards.
          
          
        </>
      ),
      status: "In progress",
    },
    
  ];

  return (
    <section className="py-10 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h1 className="text-xl md:text-5xl font-bold text-blue-900 mb-4">
            Our Legacy of Excellence
          </h1>
          <p className=" text-md md:text-lg text-gray-600 max-w-4xl mx-auto">
          with over six decades of combined industry expertise, Monto Motors Limited has earned the clients by consistently delivering Precision - engineered automotive components that meet global quality standards.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Heritage */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-4 shadow-sm border">
                <Calendar className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-blue-900">
                  Our Heritage
                </h2>
                <p className="text-gray-600">Journey through time</p>
              </div>
            </div>

            <div className="space-y-4">
              {heritageItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`group bg-white p-6 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 cursor-pointer ${
                    hoveblueCard === `heritage-${idx}`
                      ? "shadow-lg"
                      : "shadow-sm"
                  }`}
                  onMouseEnter={() => setHoveblueCard(`heritage-${idx}`)}
                  onMouseLeave={() => setHoveblueCard(null)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        {/* Year with font-sans */}
                        {item.year && (
                          <span className="text-md  md:text-xl font-bold text-gray-800 mr-3">
                            {item.year}
                          </span>
                        )}
                        <h3 className="text-md md:text-lg font-bold text-gray-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm md:text-lg text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Certifications */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-4 shadow-sm border">
                <Award className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
              </div>
              <div>
                <h2 className="text-lg md:text-2xl font-bold text-blue-900">
                  Quality & Certification
                </h2>
                <p className="text-gray-600">Industry standards excellence</p>
              </div>
            </div>

            <div className="space-y-10">
              {certifications.map((item, idx) => (
                <div
                  key={idx}
                  className={`group bg-white p-6 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 cursor-pointer ${
                    hoveblueCard === `cert-${idx}` ? "shadow-lg" : "shadow-sm"
                  }`}
                  onMouseEnter={() => setHoveblueCard(`cert-${idx}`)}
                  onMouseLeave={() => setHoveblueCard(null)}
                >
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mr-4">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      {/* Title with numbers wrapped */}
                      <h3 className="text-lg  md:text-xl font-bold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      {/* Subtitle with numbers wrapped */}
                      <span
                        className={`text-sm font-medium ${item.subtitleColor}`}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  {/* Status indicator */}
                  {/* <div className="flex items-center">
                    <div
                      className={`w-2 h-2 rounded-full mr-2 ${
                        item.status === "completed"
                          ? "bg-green-500"
                          : "bg-blue-500"
                      }`}
                    ></div>
                    <span className="text-sm text-gray-500">
                      {item.status === "completed"
                        ? "Certified"
                        : "In Progress"}
                    </span>
                  </div> */}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondPage;
