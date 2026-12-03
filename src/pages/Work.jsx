import React from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import cafemenu from "../images/cafemenu.png";
import gym from "../images/gym.png";
import honda from "../images/honda.png";

const Work = () => {
  const projects = [
    {
      id: 1,
      number: "01",
      title: "Cafe Menu Design",
      image: cafemenu,
      description: "A clean and attractive cafe menu design.",
    },
    {
      id: 2,
      number: "02",
      title: "Gym Booking Website",
      image: gym,
      description: "A modern gym website booking design.",
    },
    {
      id: 3,
      number: "03",
      title: "Honda Car Sale",
      image: honda,
      description: "A responsive car sales website design.",
    },
  ];

  return (
    <section
      id="work"
      className="relative min-h-screen overflow-hidden rounded-2xl bg-[#F7F0E3] px-5 py-16 md:px-10 lg:px-14"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D9AD69]/10 blur-3xl" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-16 text-center"
      >
        <span className="inline-block rounded-full border border-[#BD8B42]/40 px-5 py-2 text-xs font-bold tracking-[0.25em] text-[#174A3D]">
          MY CREATIVE WORK
        </span>

        <h1 className="mt-6 font-serif text-5xl font-bold text-[#17372F] md:text-7xl">
          My <span className="italic text-[#BD8B42]">Projects.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#59645C] md:text-lg">
          Some of my recent work and creative designs.
        </p>

        <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#BD8B42]" />
      </motion.div>

      {/* Projects */}
      <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            whileHover={{ y: -10 }}
            className="group overflow-hidden rounded-2xl border border-[#D9AD69]/30 bg-white shadow-lg shadow-[#174A3D]/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#174A3D]/15"
          >
            {/* Image */}
            <div className="relative h-60 overflow-hidden bg-[#E9E4D8]">
              <motion.img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102F28]/60 via-transparent to-transparent opacity-70" />

              <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/80 px-4 py-2 font-serif text-sm font-bold text-[#174A3D] backdrop-blur-md">
                PROJECT {project.number}
              </span>

              <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#BD8B42] text-white shadow-lg transition-transform duration-300 group-hover:rotate-45">
                <FaArrowUpRightFromSquare />
              </div>
            </div>

            {/* Details */}
            <div className="p-6 md:p-7">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#BD8B42]" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#BD8B42]">
                  Frontend Project
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#17372F] transition-colors duration-300 group-hover:text-[#BD8B42]">
                {project.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#68736B]">
                {project.description}
              </p>

              <div className="mt-6 h-px w-full bg-[#174A3D]/10" />

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#174A3D]">
                  CREATIVE DEVELOPMENT
                </span>
                <span className="font-serif text-lg italic text-[#BD8B42]">
                  {project.number}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 mt-16 border-t border-[#174A3D]/20 pt-7 text-center"
      >
        <p className="font-serif text-lg italic text-[#174A3D]">
          Every project is a new creative journey.
        </p>
      </motion.div>
    </section>
  );
};

export default Work;