import { motion } from "framer-motion";
import SwapshellfImage from "../assets/Swapshellf.png";
import InventTrackImage from "../assets/Inventrack.png";
import portfolioImage from "../assets/portfolio.png";
import {
  FiGithub,
  FiExternalLink,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  FaReact,
  FaNodeJs,
  FaJs,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiSocketdotio,
} from "react-icons/si";

import { useState } from "react";

/*
| PROJECT DATA
*/

const projects = [
  {
    id: 1,
    title: "Swapshellf",
    category: "Full Stack MERN",
    featured: true,

    description:
      "A full-stack marketplace that allows students to buy, sell and exchange used books through a modern and interactive platform.",

    image: SwapshellfImage,

    technologies: [
      {
        name: "React",
        icon: FaReact,
        color: "text-cyan-300",
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "text-green-400",
      },
      {
        name: "Express",
        icon: SiExpress,
        color: "text-gray-300",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "text-green-400",
      },
      {
        name: "Tailwind",
        icon: SiTailwindcss,
        color: "text-cyan-400",
      },
      {
        name: "Socket.IO",
        icon: SiSocketdotio,
        color: "text-white",
      },
    ],

    features: [
      "JWT authentication",
      "Book listing & search",
      "Buy, sell & exchange workflow",
      "Cloudinary image uploads",
      "Real-time notifications",
    ],

    github: "https://github.com/RaoSiddharth01/Swapshelf",
    live: "https://swapshelff.netlify.app/",
  },

  {
    id: 2,
    title: "Inventtrack",
    category: "Full Stack MERN",
    featured: false,

    description:
      "A full-stack inventory management platform designed to manage products, vendors, purchases, transactions and stock alerts from a centralized dashboard.",

    image: InventTrackImage ,

    technologies: [
      {
        name: "React",
        icon: FaReact,
        color: "text-cyan-300",
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "text-green-400",
      },
      {
        name: "Express",
        icon: SiExpress,
        color: "text-gray-300",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "text-green-400",
      },
      {
        name: "JavaScript",
        icon: FaJs,
        color: "text-yellow-300",
      },
    ],

    features: [
      "Product management",
      "Vendor management",
      "Purchase tracking",
      "Transaction records",
      "Low-stock alerts",
    ],

    github: "https://github.com/RaoSiddharth01/InvenTrack",
    live: "https://inventtrack.netlify.app/",
  },

  {
    id: 3,
    title: "Portfolio Website",
    category: "Frontend Development",
    featured: false,

    description:
      "A modern developer portfolio designed to showcase my skills, projects, experience and technical journey with interactive animations.",

    image: portfolioImage,

    technologies: [
      {
        name: "React",
        icon: FaReact,
        color: "text-cyan-300",
      },
      {
        name: "JavaScript",
        icon: FaJs,
        color: "text-yellow-300",
      },
      {
        name: "Tailwind",
        icon: SiTailwindcss,
        color: "text-cyan-400",
      },
    ],

    features: [
      "Responsive design",
      "Framer Motion animations",
      "Interactive sections",
      "Resume integration",
      "Modern UI",
    ],

    github: "YOUR_PORTFOLIO_GITHUB",
    live: "YOUR_PORTFOLIO_LIVE",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="portfolio-section relative overflow-hidden"
    >
      {/* 
          BACKGROUND
      */}

      <div className="pointer-events-none absolute left-[-150px] top-[15%] h-[400px] w-[400px] rounded-full bg-cyan-500/[0.04] blur-[130px]" />

      <div className="pointer-events-none absolute bottom-[10%] right-[-150px] h-[400px] w-[400px] rounded-full bg-teal-500/[0.04] blur-[130px]" />

      <div className="section-container relative z-10">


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
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mb-16"
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-cyan-400" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400 sm:text-sm">
              Featured Work
            </span>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Things that
              <br />

              <span className="bg-gradient-to-r from-cyan-300 to-teal-400 bg-clip-text text-transparent">
               I've built.
              </span>
            </h2>

            <p className="max-w-md text-sm leading-6 text-gray-500">
              A selection of projects where I've applied my skills to solve
              practical problems and build complete digital experiences.
            </p>
          </div>
        </motion.div>

        {/* 
            PROJECTS
         */}

        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{
                opacity: 0,
                y: 50,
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
                duration: 0.8,
                delay: index * 0.1,
              }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
              className={`group relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm transition-all duration-500 hover:border-cyan-400/20 ${
                project.featured
                  ? "lg:min-h-[500px]"
                  : ""
              }`}
            >
              <div className="grid lg:grid-cols-2">

                {/* 
                    PROJECT VISUAL
                 */}

                <div
                  className={`relative min-h-[300px] overflow-hidden bg-black/30 ${
                    index % 2 !== 0
                      ? "lg:order-2"
                      : ""
                  }`}
                >
                  {/* Image */}

                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-contain p-4 opacity-100 transition-all duration-700 group-hover:scale-[1.03]"
                  />                  

                  {/* Dark overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                  {/* Glow */}

                  <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.08] blur-[80px] transition-all duration-500 group-hover:bg-cyan-400/[0.14]" />

                  {/* Project number */}

                  <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-xs font-bold text-gray-400 backdrop-blur-md">
                    0{index + 1}
                  </div>

                  {/* Featured badge */}

                  {project.featured && (
                    <div className="absolute right-6 top-6 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 backdrop-blur-md">
                      Featured Project
                    </div>
                  )}

                  {/* Hover button */}

                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity:
                        activeProject === project.id
                          ? 1
                          : 0,
                      scale:
                        activeProject === project.id
                          ? 1
                          : 0.8,
                    }}
                    className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400 text-black shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                  >
                    <FiArrowUpRight size={21} />
                  </motion.div>
                </div>

                <div
                  className={`relative flex flex-col justify-center p-7 sm:p-9 lg:p-11 ${
                    index % 2 !== 0
                      ? "lg:order-1"
                      : ""
                  }`}
                >
                  {/* Category */}

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
                    {project.category}
                  </p>

                  {/* Title */}

                  <h3 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    {project.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                    {project.description}
                  </p>

                  {/* Features */}

                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-xs text-gray-400"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => {
                      const Icon = tech.icon;

                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2"
                        >
                          <Icon
                            size={15}
                            className={tech.color}
                          />

                          <span className="text-[11px] text-gray-500">
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Buttons */}

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold text-gray-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.05] hover:text-cyan-300"
                    >
                      <FiGithub size={16} />

                      GitHub

                      <FiArrowUpRight
                        size={13}
                        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_8px_25px_rgba(34,211,238,0.2)]"
                    >
                      <FiExternalLink size={15} />

                      Live Demo

                      <FiArrowUpRight
                        size={13}
                        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/*
            MORE PROJECTS
         */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mt-12 flex justify-center"
        >
          <a
            href="GITHUB_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-gray-400 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.05] hover:text-cyan-300"
          >
            
            <FiArrowUpRight
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
}