
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCode } from "react-icons/fa6";

const Hero = () => {
  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-[90vh] overflow-hidden rounded-2xl bg-[#F7F0E3] px-6 py-10 md:px-12 lg:px-16">

      {/* Background decoration */}
      <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#174A3D]/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#D9AD69]/20 blur-3xl" />

      {/* Top navigation label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="font-serif text-5xl text-[#174A3D]">S</span>
          <span className="font-serif text-xl font-semibold text-[#17372F]">
            Safa Maryam
          </span>
        </div>

        <Link
          to="/contact"
          className="hidden rounded-full border border-[#174A3D] px-6 py-3 text-sm font-semibold text-[#174A3D] transition duration-300 hover:bg-[#174A3D] hover:text-white sm:block"
        >
          Let's Talk <FaArrowRight className="ml-2 inline" />
        </Link>
      </motion.div>

      <div className="relative z-10 grid min-h-[680px] items-center gap-10 lg:grid-cols-2">

        {/* Left content */}
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.18 }}
          className="relative z-20 py-12"
        >
          <motion.div variants={reveal}>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#D9AD69]/50 bg-white/50 px-5 py-3 text-sm font-semibold text-[#174A3D]">
              <span className="h-3 w-3 rounded-full bg-[#174A3D]" />
              Frontend Developer
            </span>
          </motion.div>

          <motion.h1
            variants={reveal}
            className="mt-8 font-serif text-6xl font-bold leading-[1.08] tracking-tight text-[#17372F] sm:text-7xl lg:text-[82px]"
          >
            Hello, I'm
            <br />
            Safa
            <span className="text-[#BD8B42]"> Maryam</span>
          </motion.h1>

          <motion.h2
            variants={reveal}
            className="mt-7 text-xl font-semibold leading-relaxed text-[#202923] md:text-2xl"
          >
            I design & build delightful web experiences.
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mt-5 max-w-xl text-base leading-8 text-[#59645C] md:text-lg"
          >
            I'm a passionate Frontend Developer learning to create modern,
            responsive, and user-friendly websites.
          </motion.p>

          <motion.div
            variants={reveal}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              to="/work"
              className="group flex items-center gap-4 rounded-full bg-[#174A3D] px-8 py-4 font-semibold text-white shadow-lg shadow-[#174A3D]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#BD8B42]"
            >
              View My Work
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="group flex items-center gap-4 rounded-full border border-[#174A3D] px-8 py-4 font-semibold text-[#174A3D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#174A3D] hover:text-white"
            >
              Contact Me
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right animated artwork - no photo */}
        <div className="relative mx-auto flex h-[440px] w-full max-w-[480px] items-center justify-center md:h-[550px]">

          {/* Rotating rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute h-[370px] w-[370px] rounded-full border border-dashed border-[#BD8B42]/60 md:h-[450px] md:w-[450px]"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute h-[300px] w-[300px] rounded-full border border-[#174A3D]/20 md:h-[370px] md:w-[370px]"
          />

          {/* Green abstract shape */}
          <motion.div
            animate={{ rotate: [0, 8, 0], y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-64 w-64 rounded-[45%] bg-gradient-to-br from-[#286B56] via-[#174A3D] to-[#092C26] shadow-2xl md:h-80 md:w-80"
          />

          {/* Golden ribbon */}
          <motion.div
            animate={{ rotate: [0, 8, -4, 0], x: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-24 w-[115%] rotate-[-25deg] rounded-[50%] border-[15px] border-[#D8AC65] shadow-[0_15px_35px_rgba(120,80,25,0.25)] md:border-[20px]"
          />

          {/* Glass code card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute z-10 flex h-52 w-64 items-center justify-center rounded-3xl border border-white/70 bg-white/25 shadow-2xl backdrop-blur-xl md:h-64 md:w-80"
          >
            <FaCode className="text-8xl text-[#174A3D] md:text-9xl" />
          </motion.div>

          {/* Floating skill card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-1 right-0 z-20 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-xl backdrop-blur-xl md:right-[-10px]"
          >
            <p className="mb-3 font-serif text-lg font-bold text-[#174A3D]">
              My Skills
            </p>
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#174A3D]/10 px-3 py-2 text-xs font-semibold text-[#174A3D]"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Floating gold ball */}
          <motion.div
            animate={{ y: [0, -18, 0], rotate: 360 }}
            transition={{ y: { duration: 4, repeat: Infinity }, rotate: { duration: 12, repeat: Infinity, ease: "linear" } }}
            className="absolute right-8 top-5 h-12 w-12 rounded-full bg-gradient-to-br from-[#F7D89C] to-[#A87532] shadow-lg"
          />

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-16 left-2 h-7 w-7 rounded-full bg-gradient-to-br from-[#D9AD69] to-[#A87532]"
          />
        </div>
      </div>

      {/* Bottom highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-20 mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-7 rounded-full border border-white/70 bg-white/40 px-6 py-5 shadow-sm backdrop-blur-lg"
      >
        <span className="font-medium text-[#17372F]">✧ Clean Code</span>
        <span className="hidden h-6 w-px bg-[#BD8B42]/50 sm:block" />
        <span className="font-medium text-[#17372F]">✦ Creative Design</span>
        <span className="hidden h-6 w-px bg-[#BD8B42]/50 sm:block" />
        <span className="font-medium text-[#17372F]">♡ Always Learning</span>
      </motion.div>

    </section>
  );
};

export default Hero;