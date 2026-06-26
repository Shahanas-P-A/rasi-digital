import {
  FaBullhorn,
  FaSearch,
  FaGlobe,
  FaChartLine,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaBullhorn />,
      title: "Social Media Marketing",
      description: "Content, campaigns & audience growth.",
    },
    {
      icon: <FaSearch />,
      title: "SEO Optimization",
      description: "Higher rankings & organic traffic.",
    },
    {
      icon: <FaGlobe />,
      title: "Website Design",
      description: "Modern websites that convert.",
    },
    {
      icon: <FaChartLine />,
      title: "Paid Advertising",
      description: "Meta & Google Ads management.",
    },
  ];

  return (
    <section
      id="services"
       className="relative pt-32 pb-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto w-full">

        {/* Heading */}
        <div className="mb-10 text-left">
          <span
            className="
              inline-flex
              px-4
              py-2
              rounded-full
              border
              border-white/10
              bg-white/[0.03]
              text-xs
              tracking-[3px]
              text-gray-300
            "
          >
            SERVICES
          </span>

         
<h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
  Services Built For
  <span className="block text-gray-400">
    Visibility & Growth
  </span>
  
</h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service) => (
            <div
              key={service.title}
              className="
                p-6
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                hover:bg-white/[0.05]
                transition-all
                duration-300
              "
            >

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-2xl
                  bg-white/[0.05]
                  border
                  border-white/10
                  mb-5
                "
              >
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {service.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;