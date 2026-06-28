import { useState } from "react";
import axios from "axios";


import {
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  const contacts = [
    {
      title: "WhatsApp",
      icon: <FaWhatsapp className="text-green-400 text-xl" />,
      link: "https://wa.me/919846549822",
    },
    {
      title: "Email",
      icon: <FaEnvelope className="text-blue-400 text-xl" />,
      link: "mailto:muhammedrasi1827@gmail.com",
    },
    {
      title: "Instagram",
      icon: <FaInstagram className="text-pink-400 text-xl" />,
      link: "https://instagram.com/rasi.digital",
    },
    {
      title: "LinkedIn",
      icon: <FaLinkedin className="text-cyan-400 text-xl" />,
      link: "https://linkedin.com/in/rasidigital",
    },
  ];
  const [status, setStatus] = useState("");
const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  service: "",
  message: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
   await axios.post(
  "https://portfolio-backend-ney5.onrender.com/api/contact",
  formData
);

    setStatus("success");

setFormData({
  name: "",
  email: "",
  service: "",
  message: "",
});

setTimeout(() => {
  setStatus("");
}, 5000);

 } catch (err) {
  console.error(err);

setStatus("error");

  setTimeout(() => {
    setStatus("");
  }, 5000);

} finally {
  setLoading(false);
}
};

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 px-5 sm:px-8 lg:px-12"
    >
      {/* Background */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-white/5 blur-[160px]" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-white/5 blur-[160px]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Top Section */}

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}

          <div>

            <span className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-xs tracking-[3px] uppercase text-gray-300">
              Contact
            </span>

            <h2 className="mt-6 text-4xl sm:text-5xl font-bold leading-tight">
              Let's Build
              <span className="block text-gray-400">
                Something Amazing
              </span>
            </h2>

            <p className="mt-5 max-w-md text-gray-400 leading-8">
              Have an idea? Let's make it happen.
              Reach out through your preferred platform or send
              a project request below.
            </p>

          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-4">

            {contacts.map((item) => (

              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-14 rounded-xl border border-white/10 bg-white/[0.04]
                hover:bg-white/[0.07] hover:border-white/20
                transition-all duration-300
                flex items-center justify-center gap-3"
              >

                {item.icon}

                <span className="font-medium">
                  {item.title}
                </span>

              </a>

            ))}

          </div>

        </div>

        {/* Divider */}

        <div className="my-14 border-t border-white/10"></div>
                {/* Form */}

       <div
  className="
max-w-2xl
mx-auto
rounded-3xl
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
p-6
sm:p-7
shadow-[0_20px_60px_rgba(0,0,0,0.35)]
transition-all
duration-300
"
>
  <div className="text-center mb-10">
            <h3 className="text-3xl font-bold">
              Start Your Project
            </h3>

            <p className="mt-3 text-gray-400">
              Tell me a little about your project and I'll get back to you within 24 hours.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email */}

            <div className="grid md:grid-cols-2 gap-5">

              <input
type="text"
name="name"
value={formData.name}
onChange={handleChange}
placeholder="Your Name"
                className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 outline-none transition-all duration-300 focus:border-white/30"
              />

              <input
type="email"
name="email"
value={formData.email}
onChange={handleChange}
placeholder="Your Email"
                className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 outline-none transition-all duration-300 focus:border-white/30"
              />

            </div>

            {/* Service */}

           <select
name="service"
value={formData.service}
onChange={handleChange}
  className="
    w-full
    h-14
    rounded-xl
    border
    border-white/10
    bg-[#111]
    text-white
    px-5
    outline-none
    appearance-none
    focus:border-white/30
  "
>
  <option value="" disabled>
    Select Service
  </option>

  <option value="website">Website Design</option>
  <option value="ecommerce">E-commerce Website</option>
  <option value="landing">Landing Page</option>
  <option value="seo">SEO</option>
  <option value="marketing">Digital Marketing</option>
  <option value="poster">Poster Design</option>
  <option value="branding">Brand Identity</option>
  <option value="other">Other</option>
</select>
            {/* Message */}

            <textarea
name="message"
value={formData.message}
onChange={handleChange}
rows={6}
placeholder="Tell me about your project..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 resize-none outline-none transition-all duration-300 focus:border-white/30"
            />

            {/* Button */}

            <div className="flex justify-center pt-2">

   <button
  type="submit"
  disabled={loading}
  className={`px-10 py-4 rounded-full font-semibold transition ${
    loading
      ? "bg-gray-500 text-white cursor-not-allowed"
      : "bg-white text-black hover:bg-gray-200"
  }`}
>
  <>
  {loading ? (
    <>
      <span className="animate-pulse">Sending...</span>
    </>
  ) : (
    "Send Project Request"
  )}
</>
</button>
</div>
{status === "success" && (
  <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center text-green-400">
    ✅ Thank you! Your project request has been sent successfully.
    <br />
    I'll get back to you within 24 hours.
  </div>
)}

{status === "error" && (
  <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-red-400">
    ❌ Failed to send your request. Please try again.
  </div>
)}
          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;