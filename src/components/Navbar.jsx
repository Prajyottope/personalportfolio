import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import {
  about,
  achievements,
  project,
  portfolio,
  skills,
  testimonials,
  contact,
} from "../assets";
import useNavPeek from "../reactbits/hooks/useNavPeek";

const NAV_LINKS = [
  { title: "home", href: "#hero", img: portfolio },
  {
    title: "about",
    href: "#about",
    img: about,
  },
  {
    title: "project",
    href: "#projects",
    img: project,
  },
  {
    title: "achievements",
    href: "#achievements",
    img: achievements,
  },
  {
    title: "skills",
    href: "#skills",
    img: skills,
  },
  {
    title: "highlights",
    href: "#testimonials",
    img: testimonials,
  },
  {
    title: "contact",
    href: "#contact",
    img: contact,
  },
];

const opacity = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.35 } },
  closed: { opacity: 0, transition: { duration: 0.35 } },
};
const height = {
  initial: { height: 0 },
  enter: {
    height: "auto",
    transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
  },
  exit: { height: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
};
const blur = {
  initial: { filter: "blur(0px)", opacity: 1 },
  open: { filter: "blur(4px)", opacity: 0.6, transition: { duration: 0.3 } },
  closed: { filter: "blur(0px)", opacity: 1, transition: { duration: 0.3 } },
};
const translate = {
  initial: { y: "100%", opacity: 0 },
  enter: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: i[0] },
  }),
  exit: (i) => ({
    y: "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: i[1] },
  }),
};

function getChars(word) {
  return word.split("").map((char, i) => (
    <motion.span
      className="pointer-events-none"
      custom={[i * 0.02, (word.length - i) * 0.01]}
      variants={translate}
      initial="initial"
      animate="enter"
      exit="exit"
      key={char + i}
      style={{ display: "inline-block" }}
    >
      {char}
    </motion.span>
  ));
}

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {
    hoverIndex,
    activeIndex,
    isHovering,
    preview,
    focusedIndex,
    handleEnter,
    handleLeave,
    handleClick,
  } = useNavPeek(NAV_LINKS);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 200) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`z-30 fixed top-0 left-0 w-full transition-colors duration-500 ease-in  ${
        scrolled ? "backdrop-blur-xl" : ""
      } `}
      style={{
        background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-between max-w-8xl my-2 mx-4 relative">
        <a href="#hero" className="flex mx-2 sm:mx-6 items-center justify-center">
          <span className="text-lg font-semibold tracking-tight text-neutral-950 transition-transform duration-300 hover:scale-105 sm:text-xl">
            — Prajyot
          </span>
        </a>
        <div className="flex items-center gap-4 sm:gap-8">
          <a
            href="https://github.com/Prajyottope"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base sm:text-lg font-medium text-neutral-950 transition-colors hover:text-[#5850ec]"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/22Bit/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base sm:text-lg font-medium text-neutral-950 transition-colors hover:text-[#5850ec]"
          >
            LeetCode
          </a>
          <button
            onClick={() => setIsActive((v) => !v)}
            className="flex items-center justify-center gap-3 my-2 sm:my-4 p-2 bg-transparent text-base font-normal text-neutral-950 cursor-pointer"
            aria-label={isActive ? "Close menu" : "Open menu"}
          >
            <div
              className="relative flex items-center text-[18px] sm:text-[22px]"
              style={{ minWidth: 50 }}
            >
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
                className="transition-opacity"
                style={{
                  margin: 0,
                  position: !isActive ? "static" : "absolute",
                  left: 0,
                }}
              >
                Menu
              </motion.p>
              <motion.p
                variants={opacity}
                animate={isActive ? "open" : "closed"}
                className="transition-opacity"
                style={{
                  margin: 0,
                  position: isActive ? "static" : "absolute",
                  left: 0,
                }}
              >
                Close
              </motion.p>
            </div>
            <div className="relative w-[22.5px] h-[16px] flex flex-col justify-center items-center mx-1 sm:mx-2">
              <motion.span
                className="absolute left-0 w-full h-[1px] bg-neutral-900 block"
                style={{ top: 0 }}
                animate={
                  isActive
                    ? { rotate: 45, top: "7.5px" }
                    : { rotate: 0, top: 0 }
                }
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.span
                className="absolute left-0 w-full h-[1px] bg-neutral-900 block"
                style={{ top: "7.5px" }}
                animate={
                  isActive
                    ? { opacity: 0 }
                    : { opacity: 1, rotate: 0, top: "7.5px" }
                }
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.span
                className="absolute left-0 w-full h-[1px] bg-neutral-900 block"
                style={{ top: "15px" }}
                animate={
                  isActive
                    ? { rotate: -45, top: "7.5px" }
                    : { rotate: 0, top: "15px" }
                }
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
          </button>
        </div>
      </div>
      <motion.div
        variants={height}
        initial="initial"
        animate={isActive ? "enter" : "exit"}
        className="w-full left-0 absolute shadow-2xl backdrop-blur-2xl"
        style={{ zIndex: 20, background: "rgba(255,255,255,0.97)" }}
      >
        <AnimatePresence>
          {isActive && (
            <motion.div
              className="flex flex-col md:flex-row justify-between items-start md:items-center w-full max-w-8xl mx-auto relative py-6 px-4 sm:px-8 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex flex-col md:flex-wrap items-start gap-1 w-full md:w-2/3 pl-2 sm:pl-6">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.title}
                    href={link.href}
                    className="group cursor-pointer rounded-lg px-2 sm:px-3 py-2 text-2xl sm:text-4xl md:text-6xl font-extrabold uppercase transition-all duration-200 text-left relative w-full md:w-auto min-h-[44px] flex items-center"
                    onMouseOver={() => {
                      handleEnter(idx);
                    }}
                    onMouseLeave={handleLeave}
                    onClick={() => {
                      setIsActive(false);
                      handleClick(idx);
                    }}
                  >
                    <span className="hidden md:inline-block">
                      <motion.p
                        variants={blur}
                        animate={
                          isHovering && focusedIndex !== idx ? "open" : "closed"
                        }
                        style={{
                          display: "inline-block",
                          margin: 0,
                          color:
                            focusedIndex === idx && isHovering
                              ? "#111827"
                              : "#5850ec",
                          transition: "color 0.3s, text-shadow 0.3s",
                          textShadow:
                            focusedIndex === idx && isHovering
                              ? "0 0 10px rgba(17,24,39,0.18)"
                              : "none",
                        }}
                      >
                        {getChars(link.title.toUpperCase())}
                      </motion.p>
                    </span>

                    {/* Mobile optimized simple clean text */}
                    <span className="md:hidden tracking-wider text-neutral-900 group-hover:text-[#5850ec] group-active:text-[#5850ec] transition-colors">
                      {link.title.toUpperCase()}
                    </span>

                    <motion.div
                      layoutId={`${isActive ? "" : "underline"}`}
                      className="absolute left-0 bottom-0 h-[2px] md:h-[4px] rounded origin-left"
                      style={{
                        background:
                          focusedIndex === idx && isHovering
                            ? "#111827"
                            : "#5850ec",
                      }}
                      initial={{ width: 0, opacity: 0 }}
                      animate={
                        focusedIndex === idx && isHovering
                          ? { width: "100%", opacity: 1 }
                          : { width: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                    />
                  </a>
                ))}
              </div>
              {isActive && (
                <motion.div
                  variants={opacity}
                  initial="initial"
                  animate={isHovering ? "open" : "closed"}
                  className="hidden md:flex items-center justify-start w-1/3 h-full"
                  style={{ minHeight: 200 }}
                >
                  <img
                    src={preview || NAV_LINKS[activeIndex].img}
                    alt={
                      NAV_LINKS[focusedIndex]?.title ||
                      NAV_LINKS[activeIndex].title
                    }
                    className="object-cover rounded-lg shadow-lg border border-neutral-200"
                    style={{
                      width: "480px",
                      height: "270px",
                      aspectRatio: "16/9",
                      maxWidth: "90vw",
                      maxHeight: "60vh",
                    }}
                  />
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
};

export default Navbar;
