import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

const INTRO_LINES = [
  "Problem solving using Java",
  "Aspiring software developer",
  "Competitive coding in Java",
];

const RESUME_URL = "/prajyot_resume.pdf";

const Hero = () => {
  const [introIndex, setIntroIndex] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const photoX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const photoY = useSpring(pointerY, { stiffness: 90, damping: 22 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setIntroIndex((index) => (index + 1) % INTRO_LINES.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [reduceMotion]);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 24);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 16);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      className="relative isolate min-h-[680px] h-[100svh] overflow-hidden bg-slate-300 text-slate-950"
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(226,232,240,0.3), rgba(226,232,240,0.06)), url('/assets/portfolio-background.png')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-slate-950/10" />

      <motion.img
        src="/assets/prajyot-hero-original.png"
        alt="Prajyot"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ x: photoX, y: photoY, mixBlendMode: "multiply" }}
        className="pointer-events-none absolute bottom-0 right-[-14%] z-0 h-[62%] max-w-[72vw] object-contain object-bottom sm:right-[8%] sm:h-[82%] lg:right-[13%] lg:h-[94%]"
      />

      <div className="relative z-10 mx-auto h-full max-w-[1600px] px-5 pt-24 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="absolute left-5 top-[24%] max-w-[min(560px,calc(100%-2.5rem))] sm:left-10 lg:left-16 lg:top-[25%]"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700 sm:text-sm">
            Computer Science Student · Java Developer
          </p>

          <div
            className="min-h-[5.5rem] text-2xl font-medium leading-tight tracking-tight text-slate-950 sm:min-h-[6.5rem] sm:text-4xl lg:text-5xl"
            aria-label={INTRO_LINES[introIndex]}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={INTRO_LINES[introIndex]}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                {INTRO_LINES[introIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-can-hover inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-blue-700/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              View resume
              <span className="ml-2" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href={RESUME_URL}
              download="Prajyot_Tope_Resume.pdf"
              className="cursor-can-hover inline-flex min-h-12 items-center justify-center rounded-full border border-slate-950/40 bg-white/35 px-6 py-3 text-sm font-semibold text-slate-950 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-700 hover:bg-blue-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              Download PDF
              <span className="ml-2" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-[22%] left-5 z-10 whitespace-nowrap text-[clamp(4rem,11vw,11rem)] font-medium leading-[0.82] tracking-[-0.085em] text-white drop-shadow-[0_3px_20px_rgba(15,23,42,0.42)] sm:left-10 lg:left-16"
        >
          Prajyot
        </motion.h1>
      </div>
    </section>
  );
};

export default Hero;
