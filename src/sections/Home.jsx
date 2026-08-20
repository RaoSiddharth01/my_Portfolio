import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import {
  FaGithub,
  FaLinkedinIn,
  FaCode,
  FaReact,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";

import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

import { SiMongodb } from "react-icons/si";

import robot from "../assets/avator.png";
import resume from "../assets/Resume_Siddharth.pdf";

const roles = [
  "Full Stack Developer",
  "React Developer",
  "MERN Developer",
  "Problem Solver",
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  
  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));

        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="portfolio-section relative flex min-h-screen items-center overflow-hidden"
    >
      {/* 
          Background Glow
       */}

      <div className="pointer-events-none absolute left-[5%] top-[20%] h-[350px] w-[350px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute right-[5%] top-[30%] h-[450px] w-[450px] rounded-full bg-teal-500/[0.06] blur-[140px]" />

      
      <div className="section-container relative z-10">
        <div className="grid min-h-[680px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

    
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="relative z-20"
          >
      

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.6,
              }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-cyan-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400 sm:text-sm">
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Hello */}

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.6,
              }}
              className="text-xl font-medium text-gray-300"
            >
              Hello, I'm
            </motion.p>


            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
              }}
              className="mt-2 text-6xl font-black leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-[86px]"
            >
              Siddharth
              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Rao.
              </span>
            </motion.h1>


            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.8,
              }}
              className="mt-7 flex min-h-[34px] items-center text-lg font-semibold sm:text-xl"
            >
              <span className="text-gray-400">
                I'm a&nbsp;
              </span>

              <span className="text-cyan-300">
                {displayText}
              </span>

              <span className="ml-1 h-6 w-[2px] animate-pulse bg-cyan-400" />
            </motion.div>

            {/* Description */}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.9,
                duration: 0.7,
              }}
              className="mt-5 max-w-xl text-base leading-7 text-gray-500 sm:text-lg"
            >
              I build modern, scalable and user-focused web applications
              using React, Node.js, Express and MongoDB — combining clean
              code with thoughtful user experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.05,
                duration: 0.7,
              }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button
                onClick={scrollToProjects}
                className="group flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_10px_35px_rgba(34,211,238,0.25)]"
              >
                Explore My Work

                <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10"
              >
                <FiDownload className="transition-transform group-hover:-translate-y-1" />

                View Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 1.25,
                duration: 0.8,
              }}
              className="mt-9 flex items-center gap-4"
            >
              <span className="mr-2 text-xs uppercase tracking-[0.2em] text-gray-700">
                Connect
              </span>

              <a
                href="https://github.com/RaoSiddharth01"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/siddharth-rao-0a1778298/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <FaLinkedinIn size={17} />
              </a>

              <a
                href="https://leetcode.com/u/Siddharth_Rao9251/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <FaCode size={17} />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
              x: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="relative flex min-h-[520px] items-center justify-center"
          >
            {/* Main Glow */}

            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.35, 0.55, 0.35],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-[330px] w-[330px] rounded-full bg-cyan-400/10 blur-[90px] sm:h-[430px] sm:w-[430px]"
            />

            {/* Rotating Ring */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[350px] w-[350px] rounded-full border border-cyan-400/10 border-dashed sm:h-[450px] sm:w-[450px]"
            />

            {/* Second Ring */}

            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[290px] w-[290px] rounded-full border border-teal-400/[0.08] sm:h-[390px] sm:w-[390px]"
            />

            {/* Robot */}

            <motion.div
              animate={{
                y: [0, -14, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <motion.img
                src={robot}
                alt="Siddharth developer illustration"
                className="w-[280px] object-contain drop-shadow-[0_0_45px_rgba(34,211,238,0.2)] sm:w-[360px] lg:w-[440px]"
                animate={{
                  rotate: [0, 1, 0, -1, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-[5%] top-[20%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/70 text-cyan-300 shadow-lg backdrop-blur-xl"
            >
              <FaReact size={23} />
            </motion.div>

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[3%] top-[28%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/70 text-green-400 shadow-lg backdrop-blur-xl"
            >
              <FaNodeJs size={23} />
            </motion.div>

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[18%] left-[10%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/70 text-orange-400 shadow-lg backdrop-blur-xl"
            >
              <FaJava size={23} />
            </motion.div>

            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[15%] right-[8%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/70 text-green-400 shadow-lg backdrop-blur-xl"
            >
              <SiMongodb size={23} />
            </motion.div>

      
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1.4,
                duration: 0.7,
              }}
              className="absolute bottom-4 right-0 z-30 rounded-2xl border border-white/10 bg-black/75 px-5 py-3 shadow-xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </span>

                <span className="text-xs text-gray-500">
                  Available for
                </span>
              </div>

              <p className="mt-1 text-sm font-semibold text-cyan-300">
                Software Opportunities
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={scrollToAbout}
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-gray-600 transition hover:text-cyan-300"
        aria-label="Scroll to About"
      >
        <span className="text-[9px] uppercase tracking-[0.35em]">
          Scroll
        </span>

        <FiArrowDown size={18} />
      </motion.button>
    </section>
  );
}