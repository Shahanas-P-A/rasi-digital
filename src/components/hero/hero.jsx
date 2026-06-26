import { motion } from "framer-motion";
import rasiImage from "../../assets/profile/rasi.png";

function Hero() {
  return (
    <section
  id="home"
  className="relative min-h-[120vh] flex items-center overflow-hidden pt-20 pb-28"
>
      

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 flex justify-center lg:justify-start"
          >
            <div className="relative flex justify-center">

              {/* Premium Glow */}
              <div
  className="
    absolute
    -bottom-24
    w-[420px]
    h-[420px]
    sm:w-[560px]
    sm:h-[560px]
    lg:w-[720px]
    lg:h-[720px]
    rounded-full
    bg-gradient-to-br
    from-cyan-500/25
    via-blue-500/20
    to-violet-500/25
    blur-[170px]
  "
/>

              <img
                src={rasiImage}
                alt="Rasi Digital"
                className="
                  relative
                  z-10
                  w-[220px]
                  sm:w-[280px]
                  md:w-[340px]
                  lg:w-[400px]
                  xl:w-[450px]
                  object-contain
                  drop-shadow-[0_35px_80px_rgba(0,0,0,.8)]
                "
              />

            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 text-center lg:text-left"
          >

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
              DIGITAL MARKETING SPECIALIST
            </span>

            <h1
              className="
                mt-5
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-[58px]
                xl:text-[64px]
                font-bold
                leading-[1]
              "
            >
              Grow Your Brand

              <span className="block text-gray-400">
                Through Digital
              </span>

              Marketing
            </h1>

            <p
              className="
                mt-5
                text-gray-400
                text-base
                sm:text-lg
                leading-7
                max-w-xl
                mx-auto
                lg:mx-0
              "
            >
              Helping businesses grow through social media marketing,
              SEO, branding, content strategy and high-converting
              websites that attract customers and generate measurable
              results.
            </p>

            {/* Buttons */}
            <div
              className="
                flex
                flex-col
                sm:flex-row
                gap-4
                mt-8
                justify-center
                lg:justify-start
              "
            >
              <a
                href="#work"
                className="
                  px-7
                  py-3
                  rounded-full
                  bg-white
                  text-black
                  font-semibold
                  hover:scale-105
                  transition
                "
              >
                View Portfolio
              </a>

              <a
                href="#contact"
                className="
                  px-7
                  py-3
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.03]
                  hover:bg-white/[0.05]
                  transition
                "
              >
                Contact Me
              </a>
            </div>

            {/* Stats */}
            <div
              className="
                grid
                grid-cols-3
                gap-6
                max-w-md
                mx-auto
                lg:mx-0
                mt-10
              "
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  50+
                </h3>
                <p className="text-gray-400 text-sm">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  20+
                </h3>
                <p className="text-gray-400 text-sm">
                  Clients
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  100K+
                </h3>
                <p className="text-gray-400 text-sm">
                  Reach
                </p>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;