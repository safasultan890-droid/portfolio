import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaMessage,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaCheck,
  FaPaperPlane,
} from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
     ` Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:safasultan296@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "safasultan296@gmail.com",
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+92 3260690805",
    },
    {
      icon: FaLocationDot,
      title: "Location",
      value: "Lahore, Pakistan",
    },
  ];

  const services = [
    "Responsive Website Design",
    "Frontend Web Development",
    "Modern UI Design",
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden rounded-2xl bg-[#F7F0E3] px-5 py-16 md:px-10 lg:px-14"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#D9AD69]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#174A3D]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#BD8B42]/40 px-5 py-2 text-xs font-bold tracking-[0.25em] text-[#174A3D]">
            GET IN TOUCH
          </span>

          <h1 className="mt-6 font-serif text-5xl font-bold text-[#17372F] md:text-7xl">
            Contact <span className="italic text-[#BD8B42]">Me.</span>
          </h1>

          <p className="mt-4 text-base text-[#59645C] md:text-lg">
            Let's work together!
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#BD8B42]" />
        </motion.div>

        {/* Main layout */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="rounded-3xl bg-[#174A3D] p-7 text-white shadow-2xl shadow-[#174A3D]/15 md:p-9"
          >
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9AD69]">
              <FaMessage className="text-2xl text-[#17372F]" />
            </div>

            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              Let's work together!
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/75 md:text-base">
              Have a project in mind or need a website? I'd love to hear from
              you. Feel free to contact me, and let's create something amazing
              together.
            </p>

            {/* Contact information */}
            <div className="mt-10 space-y-7">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.15 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D9AD69]">
                      <Icon className="text-lg" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 break-all text-sm text-white/70">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="my-9 h-px bg-white/20" />

            {/* Services */}
            <h3 className="mb-5 font-serif text-2xl font-bold text-[#F7F0E3]">
              My Services
            </h3>

            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 text-sm text-white/80"
                >
                  <FaCheck className="shrink-0 text-[#D9AD69]" />
                  {service}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="rounded-3xl border border-[#D9AD69]/30 bg-white/70 p-7 shadow-xl shadow-[#174A3D]/5 backdrop-blur-xl md:p-10"
          >
            <span className="text-xs font-bold tracking-[0.25em] text-[#BD8B42]">
              SEND A MESSAGE
            </span>

            <h2 className="mt-3 font-serif text-3xl font-bold text-[#17372F] md:text-4xl">
              Let's create something great.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#68736B]">
              Fill out the form below and get in touch.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              {/* Name */}
              <div>
                <label className="mb-2 block  text-sm font-semibold text-[#17372F]">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#D9AD69]/40 bg-[#F7F0E3]/60 px-5 py-4 text-sm text-[#17372F] outline-none transition-all placeholder:text-gray-400 focus:border-[#174A3D] focus:ring-2 focus:ring-[#174A3D]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#17372F]">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Enter your email"
                  required
                  className="w-full  resize-none rounded-xl border border-[#D9AD69]/40 bg-[#F7F0E3]/60 px-5 py-4 text-sm text-[#17372F] outline-none transition-all placeholder:text-gray-400 focus:border-[#174A3D] focus:ring-2 focus:ring-[#174A3D]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#17372F]">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-xl border border-[#D9AD69]/40 bg-[#F7F0E3]/60 px-5 py-4 text-sm text-[#17372F] outline-none transition-all placeholder:text-gray-400 focus:border-[#174A3D] focus:ring-2 focus:ring-[#174A3D]/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#174A3D] px-7 py-4 font-semibold text-white shadow-lg shadow-[#174A3D]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#BD8B42] hover:text-[#17372F]"
              >
                Send Message
                <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {submitted && (
                <p className="text-center text-sm font-medium text-[#174A3D]">
                  Your email app should open with your message.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Bottom line */}
        <div className="mt-12 border-t border-[#174A3D]/20 pt-6 text-center">
          <p className="font-serif text-lg italic text-[#174A3D]">
            Thank you for visiting my portfolio.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Contact;