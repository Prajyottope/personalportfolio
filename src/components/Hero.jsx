import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const Hero = () => {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const photoX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const photoY = useSpring(pointerY, { stiffness: 90, damping: 22 });
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 30);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 20);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      className="relative isolate min-h-[560px] h-[100svh] overflow-hidden bg-white text-neutral-950"
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-[82%] -translate-x-1/2 overflow-hidden">
        <motion.img
          src="/assets/prajyot-hero-original.png"
          alt="Prajyot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ x: photoX, y: photoY }}
          className="h-[116.666%] w-auto max-w-none object-contain object-top"
        />
      </div>

      <div className="relative z-10 mx-auto h-full max-w-[1600px] px-5 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="absolute left-5 top-[38%] w-[min(220px,calc(100%-2.5rem))] rounded-2xl border border-neutral-200 bg-white/95 p-3 shadow-lg shadow-neutral-900/10 sm:left-10 sm:p-4 lg:left-16"
          aria-label="LeetCode highlights"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            LeetCode
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <p className="text-3xl font-semibold tracking-tight text-neutral-950">
              700+
            </p>
            <p className="text-xs text-neutral-600">problems solved</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="absolute right-5 top-[38%] text-right sm:right-10 lg:right-16"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 sm:text-base">
            Computer Science
          </p>
          <p className="mt-2 text-sm font-medium text-neutral-900 sm:text-base">
            Problem Solving · Java
          </p>
        </motion.div>

        <div className="absolute bottom-[12%] left-5 right-5 sm:left-10 sm:right-10 lg:left-16 lg:right-16 [@media(max-height:500px)]:bottom-[26%]">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap text-[clamp(3rem,13.8vw,13rem)] font-medium leading-[0.82] tracking-[-0.075em] text-neutral-950 [@media(max-height:500px)]:text-[clamp(3rem,9vw,8rem)]"
          >
            Prajyot
          </motion.h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
