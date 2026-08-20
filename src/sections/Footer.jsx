import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <div>
          <h3 className="text-xl font-bold">
            Siddharth<span className="text-cyan-400">.</span>
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Building digital experiences with code.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            <FaLinkedinIn />
          </a>

          <button
            onClick={goTop}
            className="rounded-full bg-white p-3 text-black transition hover:bg-cyan-300"
          >
            <FiArrowUp />
          </button>
        </div>

        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} Siddharth Rao. All rights reserved.
        </p>
      </div>
    </footer>
  );
}