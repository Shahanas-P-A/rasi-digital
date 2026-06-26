import Navbar from "./components/navbar/navbar"
import Hero from "./components/hero/hero";
import About from "./components/about/about";
import Portfolio from "./components/portfolio/portfolio";
import Services from "./components/services/services";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";
function App() {
  return (
    <div className="relative overflow-hidden bg-[#050505] text-white">

      {/* Global Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

        <div className="absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute top-1/3 right-[-150px] w-[650px] h-[650px] rounded-full bg-blue-500/10 blur-[180px]" />

        <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet-500/10 blur-[220px]" />

      </div>

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />

    </div>
  );
}
export default App;