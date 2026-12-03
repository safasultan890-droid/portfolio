import React from "react";
import { motion } from "framer-motion";
import {
  FaBullseye,
  FaLightbulb,
  FaGraduationCap,
  FaCode,
} from "react-icons/fa6";

const About = () => {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
  ];

  const sections = [
    {
      icon: FaBullseye,
      number: "01",
      title: "My Goal",
      description:
        "My goal is to become a professional Web Developer and build websites that provide a great user experience.",
    },
    {
      icon: FaLightbulb,
      number: "02",
      title: "My Focus",
      description:
        "Creativity · Learning · Problem Solving · Web Development",
    },
    {
      icon: FaGraduationCap,
      number: "03",
      title: "My Mindset",
      description:
        "I believe in continuous learning, creativity and hard work. I'm always excited to learn something new and take on new challenges.",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden rounded-2xl bg-[#F7F0E3] px-5 py-16 md:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#D9AD69]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#174A3D]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#BD8B42]/40 px-5 py-2 text-xs font-bold tracking-[0.25em] text-[#174A3D]">
            GET TO KNOW ME
          </span>

          <h1 className="mt-6 font-serif text-5xl font-bold text-[#17372F] md:text-7xl">
            About <span className="italic text-[#BD8B42]">Me.</span>
          </h1>

          <p className="mt-4 text-base text-[#59645C] md:text-lg">
            A little introduction about my journey and passion.
          </p>
        </motion.div>

        {/* About introduction */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-[#D9AD69]/30 bg-white/60 p-7 shadow-xl shadow-[#174A3D]/5 backdrop-blur-lg md:p-12"
        >
          <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-[#D9AD69]/15" />

          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#174A3D] shadow-lg shadow-[#174A3D]/20">
              <FaCode className="text-4xl text-[#D9AD69]" />
            </div>

            <div>
              <h2 className="mb-5 font-serif text-3xl font-bold text-[#17372F] md:text-4xl">
                Hello! I'm Safa Maryam
              </h2>

              <p className="text-base leading-8 text-[#59645C] md:text-lg">
                Hi! I'm Safa Maryam, an aspiring Web Developer who loves
                creating beautiful, responsive, and user-friendly websites.
                I love learning new technologies and turning creative ideas
                into reality through code.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Goal, focus and mindset */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {sections.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl border border-[#D9AD69]/30 bg-white/65 p-7 shadow-lg shadow-[#174A3D]/5 backdrop-blur-md transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#174A3D] transition-colors duration-300 group-hover:bg-[#BD8B42]">
                    <Icon className="text-2xl text-white" />
                  </div>

                  <span className="font-serif text-3xl italic text-[#BD8B42]/70">
                    {item.number}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#17372F]">
                  {item.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#59645C]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 rounded-3xl border border-[#D9AD69]/30 bg-[#174A3D] p-8 shadow-xl md:p-12"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-[#D9AD69]">
                WHAT I WORK WITH
              </span>

              <h2 className="mt-3 font-serif text-4xl font-bold text-[#F7F0E3] md:text-5xl">
                My Skills.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/70">
              Technologies I'm learning and using to create modern websites.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="rounded-full border border-[#D9AD69]/50 bg-white/10 px-6 py-3 text-sm font-semibold text-[#F7F0E3] transition-colors duration-300 hover:bg-[#D9AD69] hover:text-[#17372F]"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;