import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiVite,
  SiPostman,
  SiMysql,
  SiCloudinary,
  SiSocketdotio,
} from "react-icons/si";

import {
  FiCode,
  FiServer,
  FiDatabase,
  FiTool,
  FiArrowUpRight,
} from "react-icons/fi";

const skillCategories = [
  {
    title: "Frontend Development",
    description:
      "Creating responsive, interactive and modern user interfaces.",
    icon: FiCode,
    skills: [
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "text-orange-400",
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "text-blue-400",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "text-yellow-300",
      },
      {
        name: "React",
        icon: FaReact,
        color: "text-cyan-300",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "text-cyan-400",
      },
      {
        name: "Vite",
        icon: SiVite,
        color: "text-purple-400",
      },
    ],
  },

  {
    title: "Backend Development",
    description:
      "Building APIs, authentication systems and server-side applications.",
    icon: FiServer,
    skills: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "text-green-400",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "text-gray-300",
      },
      {
        name: "Java",
        icon: FaJava,
        color: "text-orange-400",
      },
      {
        name: "REST APIs",
        icon: FiServer,
        color: "text-cyan-300",
      },
      {
        name: "Socket.IO",
        icon: SiSocketdotio,
        color: "text-white",
      },
    ],
  },

  {
    title: "Database & Cloud",
    description:
      "Working with databases, file storage and cloud-based services.",
    icon: FiDatabase,
    skills: [
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "text-green-400",
      },
      {
        name: "MySQL",
        icon: SiMysql,
        color: "text-blue-300",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        color: "text-blue-400",
      },
    ],
  },

  {
    title: "Tools & Workflow",
    description:
      "Using modern development tools to build, test and manage projects.",
    icon: FiTool,
    skills: [
      {
        name: "Git",
        icon: FaGitAlt,
        color: "text-orange-400",
      },
      {
        name: "GitHub",
        icon: FaGithub,
        color: "text-white",
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "text-orange-400",
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="portfolio-section relative overflow-hidden"
    >
      {/* 
          BACKGROUND GLOW
     */}

      <div className="pointer-events-none absolute right-[-150px] top-[15%] h-[400px] w-[400px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />

      <div className="pointer-events-none absolute bottom-[-150px] left-[-100px] h-[350px] w-[350px] rounded-full bg-teal-500/[0.04] blur-[120px]" />

      <div className="section-container relative z-10">

        {/* 
            HEADER
        */}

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
              My Skills
            </span>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Technologies I 
              <br />

              <span className="bg-gradient-to-r from-cyan-300 to-teal-400 bg-clip-text text-transparent">
                Worked With...
              </span>
            </h2>

            <p className="max-w-md text-sm leading-6 text-gray-500">
              A collection of technologies and tools I've worked with while
              building projects, APIs and full-stack applications.
            </p>
          </div>
        </motion.div>

        {/*
            SKILL CATEGORIES
         */}

        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.7,
                  delay: categoryIndex * 0.1,
                }}
                whileHover={{
                  y: -5,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.04] sm:p-7"
              >
                {/* Card glow */}

                <div className="pointer-events-none absolute right-[-50px] top-[-50px] h-40 w-40 rounded-full bg-cyan-400/[0.05] blur-[70px] transition-all duration-500 group-hover:bg-cyan-400/[0.1]" />

                {/* Category heading */}

                <div className="relative z-10 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.06] text-cyan-300 transition-all duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10">
                    <CategoryIcon size={22} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}

                <div className="my-6 h-px bg-white/[0.06]" />

                {/* Skills */}

                <div className="relative z-10 flex flex-wrap gap-3">
                  {category.skills.map((skill, index) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{
                          opacity: 0,
                          scale: 0.9,
                        }}
                        whileInView={{
                          opacity: 1,
                          scale: 1,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          delay:
                            categoryIndex * 0.1 + index * 0.05,
                        }}
                        className="group/skill flex items-center gap-2 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-black/40"
                      >
                        <SkillIcon
                          size={18}
                          className={`${skill.color} transition-transform duration-300 group-hover/skill:scale-110`}
                        />

                        <span className="text-xs font-medium text-gray-400 transition-colors group-hover/skill:text-gray-200">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mt-6 rounded-3xl border border-cyan-400/10 bg-gradient-to-r from-cyan-400/[0.06] via-white/[0.02] to-transparent p-7 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </span>

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
                  Currently Learning
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                Always learning. Always building.
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                Exploring new technologies, improving system design
                fundamentals and strengthening problem-solving skills.
              </p>
            </div>

            <motion.button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="group flex shrink-0 items-center gap-2 self-start rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-cyan-300 lg:self-center"
            >
              See My Projects

              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}