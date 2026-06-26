import { useState } from "react";

import poster1 from "../../assets/portfolio/web1.jpeg";
import poster2 from "../../assets/portfolio/web2.jpeg";
import poster3 from "../../assets/portfolio/web3.jpg";
import poster4 from "../../assets/portfolio/web4.jpg";
import poster5 from "../../assets/portfolio/web5.jpg";
import poster6 from "../../assets/portfolio/web6.jpg";
import poster7 from "../../assets/portfolio/web7.jpg";

import web1 from "../../assets/portfolio/website1.png";
import web2 from "../../assets/portfolio/website2.png";
import web3 from "../../assets/portfolio/website3.png";
import web4 from "../../assets/portfolio/website4.png";

function Portfolio() {
  const [activeTab, setActiveTab] = useState("websites");

  const websites = [
    {
      name: "Enzo Homoeopathy",
      category: "Homeopathy Clinic Website",
      image: web1,
      live: "https://enzohomoeopathy.com",
    },
    {
      name: "Trazi Digital Academy",
      category: "Digital Marketing Academy",
      image: web2,
      live: "https://trazidigitalacademy.com",
    },
    {
      name: "Matt The Artist Hub",
      category: "Art Marketplace & Academy",
      image: web3,
      live: "https://mattheartisthub.in",
    },
    {
      name: "Travancore Solvents",
      category: "Spice & Agro Trading Website",
      image: web4,
      live: "https://travancoresolvents.com",
    },
  ];

  const posters = [
    poster1,
    poster2,
    poster3,
    poster4,
    poster5,
    poster6,
    poster7,
  ];

  return (
    <section
      id="work"
      className="relative overflow-hidden py-16 sm:py-20 px-5 sm:px-8 lg:px-12"
    >
      {/* Background */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-white/5 blur-[160px]" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-white/5 blur-[160px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Portfolio Header */}

<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">

  {/* Left Side */}

  <div className="max-w-xl">

    <span className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 tracking-[3px] text-xs uppercase">
      Portfolio
    </span>

    <h2 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
      Selected <span className="text-gray-400">Work</span>
    </h2>

    <p className="mt-3 text-gray-400">
      Real client websites and creative marketing designs crafted for businesses
      across healthcare, education, trading, and creative industries.
    </p>

  </div>

  {/* Right Side */}

  <div className="flex justify-start lg:justify-end">

    <div className="flex bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-xl">

      <button
        onClick={() => setActiveTab("websites")}
        className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
          activeTab === "websites"
            ? "bg-white text-black shadow-lg"
            : "text-gray-300 hover:text-white"
        }`}
      >
        Websites
      </button>

      <button
        onClick={() => setActiveTab("posters")}
        className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
          activeTab === "posters"
            ? "bg-white text-black shadow-lg"
            : "text-gray-300 hover:text-white"
        }`}
      >
        Posters
      </button>

    </div>

  </div>

</div>

        {activeTab === "websites" && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {websites.map((site) => (

              <div
                key={site.name}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(255,255,255,0.08)]"
              >

                <div className="p-4 bg-[#111]">

  <div className="rounded-2xl overflow-hidden border border-white/10">

    

    <img
      src={site.image}
      alt={site.name}
      className="w-full object-contain bg-[#111] transition duration-700 group-hover:scale-[1.02]"
    />

  </div>

</div>

                <div className="flex flex-col flex-1 p-5 sm:p-7">

                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-gray-300 text-xs border border-white/10">
                    Client Project
                  </span>

                  <h3 className="mt-4 text-2xl font-bold">
                    {site.name}
                  </h3>

                  <p className="mt-2 text-gray-400">
                    {site.category}
                  </p>

                  <a
                    href={site.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center w-full px-6 py-3 rounded-full bg-white text-black hover:bg-gray-200 transition font-semibold">
                    Visit Website ↗
                  </a>

                </div>

              </div>

            ))}

          </div>

        )}
               {/* Posters */}

        {activeTab === "posters" && (

         <div className="px-2 sm:px-0">
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

            {posters.map((poster, index) => (

              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(255,255,255,0.08)]"
              >

                <img
                  src={poster}
                  alt={`Poster ${index + 1}`}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                />

              
               </div>
            ))}

          </div>
           </div>
        )}

      </div>

    </section>
  );
}

export default Portfolio; 