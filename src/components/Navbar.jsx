import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed left-0 top-0 z-30 w-full transition-colors duration-500"
      style={{
        background: scrolled ? "rgba(248,250,252,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-10 lg:px-16"
      >
        <a
          href="#hero"
          className="cursor-can-hover text-lg font-semibold tracking-tight text-slate-950 transition-colors hover:text-blue-700 sm:text-xl"
        >
          Prajyot
        </a>

        <div className="flex items-center gap-4 sm:gap-7">
          <a
            href="https://github.com/Prajyottope"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-can-hover hidden text-sm font-medium text-slate-900 transition-colors hover:text-blue-700 sm:inline-flex"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/22Bit/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-can-hover hidden text-sm font-medium text-slate-900 transition-colors hover:text-blue-700 sm:inline-flex"
          >
            LeetCode
          </a>
          <a
            href="/prajyot_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-can-hover rounded-full border border-slate-950/30 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
          >
            Resume
          </a>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
