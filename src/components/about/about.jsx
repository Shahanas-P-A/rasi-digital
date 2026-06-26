
function About() {
  return (
    <section
      id="about"
      className="
        min-h-screen
        flex
        items-center
        px-5
        sm:px-8
  lg:px-12
  pt-16
  lg:pt-0
      "
    >
      <div className="max-w-7xl mx-auto w-full">

       <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}
           <div className="flex flex-col justify-center h-full">

            <span
              className="
inline-flex
w-fit
px-4
py-2
rounded-full
border
border-white/10
bg-white/[0.03]
text-xs
tracking-[4px]
text-gray-300
"
            >
              ABOUT ME
            </span>

            <h2
              className="
                mt-5
                text-4xl
                sm:text-5xl
                lg:text-5xl
                xl:text-6xl
                font-bold
                leading-tight
              "
            >
              Driving Growth

              <span className="block text-gray-400">
                Through Strategic
              </span>

              Digital Marketing
            </h2>

          </div>

          {/* Right */}
          <div className="lg:pt-20">

            <p
              className="
                text-gray-400
                text-base
                sm:text-lg
                leading-7
              "
            >
              I'm Rasi, a Digital Marketing Specialist helping
              businesses build stronger online brands, generate
              quality leads, and increase customer engagement.
              Through social media marketing, SEO, paid advertising,
              content strategy, and creative campaigns, I create
              digital solutions that deliver measurable business
              growth and long-term success.
            </p>

            {/* Stats */}
            <div
              className="
                grid
                grid-cols-2
                sm:grid-cols-4
                gap-6
                mt-6
              "
            >

              <div>
                <h3 className="text-3xl font-bold">
                  50+
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  20+
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Clients
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  100K+
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Reach
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  2+
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Years
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;

