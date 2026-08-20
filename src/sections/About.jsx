import { motion } from "framer-motion";

import {
  FiCode,
  FiLayers,
  FiTarget,
  FiTrendingUp,
  FiArrowUpRight,
} from "react-icons/fi";

import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { SiMongodb, SiJavascript } from "react-icons/si";

const strengths = [
  {
    icon: FiLayers,
    title: "Full Stack Development",
    description:
      "Building complete web applications from responsive interfaces to scalable backend APIs.",
  },
  {
    icon: FiCode,
    title: "Clean & Maintainable Code",
    description:
      "Focused on writing structured, reusable and easy-to-maintain code using modern development practices.",
  },
  {
    icon: FiTarget,
    title: "Problem Solving",
    description:
      "Strong interest in data structures, algorithms and solving real-world development challenges.",
  },
  {
    icon: FiTrendingUp,
    title: "Continuous Learning",
    description:
      "Constantly exploring new technologies and improving my development skills through hands-on projects.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="portfolio-section relative overflow-hidden"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute left-[-150px] top-[20%] h-[350px] w-[350px] rounded-full bg-cyan-500/[0.04] blur-[120px]" />

      <div className="section-container relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-cyan-400" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400 sm:text-sm">
              About Me
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building digital
            <br />

            <span className="bg-gradient-to-r from-cyan-300 to-teal-400 bg-clip-text text-transparent">
              experiences with purpose.
            </span>
          </h2>
        </motion.div>

    
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg leading-8 text-gray-300 sm:text-xl">
              I'm a{" "}
              <span className="font-semibold text-cyan-300">
                B.Tech Computer Science student
              </span>{" "}
              and aspiring software developer passionate about building
              modern web applications and solving technical problems.
            </p>

            <p className="mt-5 max-w-2xl leading-7 text-gray-500">
              Through hands-on projects,and continuous
              problem-solving practice, I'm constantly improving my ability
              to build software that is not only visually appealing but also
              practical and scalable.
            </p>

          
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {strengths.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                  }}
                  whileHover={{
                    y: -6,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.04]"
                >
                  {/* Glow */}

                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-400/[0.05] blur-3xl transition-opacity duration-300 group-hover:bg-cyan-400/[0.1]" />

                  <div className="relative z-10">

                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                      <Icon size={21} />
                    </div>

                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>

                    <div className="mt-5 h-px w-0 bg-cyan-400 transition-all duration-500 group-hover:w-10" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl border border-white/[0.08] bg-gradient-to-r from-cyan-400/[0.05] to-transparent p-7 sm:p-9"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
                My Approach
              </p>

              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Learn. Build. Solve. Improve.
              </h3>

              
            </div>

            <motion.button
              onClick={() =>
                document
                  .getElementById("skills")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex shrink-0 items-center gap-2 self-start rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 sm:self-center"
            >
              Explore My Skills

              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}