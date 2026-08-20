import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 180;

      let currentSection = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveSection(id);
    setMobileMenu(false);
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[#050b10]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        
        <button
          onClick={() => scrollToSection("home")}
          className="group flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06]">
            <span className="text-sm font-black text-cyan-300">
              S
            </span>
          </div>

          <span className="text-lg font-bold tracking-tight text-white">
            Siddharth<span className="text-cyan-400">.</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-md md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-cyan-300"
                    : "text-gray-500 hover:text-gray-200"
                }`}
              >
                {/* Active background */}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active"
                    className="absolute inset-0 -z-10 rounded-full bg-cyan-400/[0.08]"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}

                {/* Active underline */}

                {isActive && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute bottom-[-7px] left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-cyan-400"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}

                {item.name}
              </button>
            );
          })}
        </div>


        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-300 md:hidden"
        >
          {mobileMenu ? (
            <FiX size={20} />
          ) : (
            <FiMenu size={20} />
          )}
        </button>
      </div>

    

      {mobileMenu && (
        <motion.div
          initial={{
            opacity: 0,
            height: 0,
          }}
          animate={{
            opacity: 1,
            height: "auto",
          }}
          exit={{
            opacity: 0,
            height: 0,
          }}
          className="border-b border-white/[0.06] bg-[#050b10]/95 px-5 pb-5 backdrop-blur-xl md:hidden"
        >
          <div className="space-y-1 pt-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm transition-all ${
                    isActive
                      ? "bg-cyan-400/[0.07] text-cyan-300"
                      : "text-gray-500 hover:bg-white/[0.03] hover:text-gray-200"
                  }`}
                >
                  <span>{item.name}</span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
                  )}
                </button>
              );
            })}

            {/* Mobile Resume */}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-black"
            >
              Download Resume

              <FiDownload size={16} />
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}