import { useEffect, useState } from "react";

import useParallax from "../reactbits/hooks/useParallax";
import { styles } from "../styles";
import useMediaQuery from "../utils/useMediaQuery";
import { ComputersCanvas } from "./canvas";
import { TextEffect } from "@/components/ui/text-effect";

const Hero = () => {
  const typedItems = [
    "CS Undergraduate",
    "Full-Stack Developer",
    "Problem Solver",
    "Java Programmer",
  ];
  const [itemIndex, setItemIndex] = useState(0);
  const [textTrigger, setTextTrigger] = useState(true);

  const isMobile = useMediaQuery("(max-width: 768px)");
  const { style: parallaxStyle } = useParallax({
    strength: 0.03,
    maxOffset: 15,
    enabled: !isMobile,
  });

  useEffect(() => {
    let transitionTimeout;
    const interval = setInterval(() => {
      setTextTrigger(false);
      transitionTimeout = window.setTimeout(() => {
        setItemIndex((currentIndex) => (currentIndex + 1) % typedItems.length);
        setTextTrigger(true);
      }, 180);
    }, 2600);

    return () => {
      clearInterval(interval);
      window.clearTimeout(transitionTimeout);
    };
  }, []);
  return (
    <section className={`relative w-full h-[75vh] sm:h-screen mx-auto`} id="hero">
      <div
        className={`absolute inset-0 top-[90px] sm:top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-3 sm:gap-5 pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-3 sm:mt-5">
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#5850EC]" />
          <div className="w-1 sm:h-80 h-32 violet-gradient" />
        </div>

        <div style={parallaxStyle} className="pointer-events-auto">
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#5850EC]">Prajyot Tope</span>
          </h1>
          <p className={`${styles.heroSubText} mt-1.5 sm:mt-2 text-white-100`}>
            I'm{" "}
            <TextEffect
              per="word"
              preset="slide"
              trigger={textTrigger}
              className="inline-block font-bold text-[#5850EC]"
            >
              {typedItems[itemIndex]}
            </TextEffect>
            <br />
            <span className="text-xs sm:text-base font-medium opacity-90 inline-block mt-1">
              Computer Science undergraduate seeking an SDE internship to build scalable software solutions.
            </span>
          </p>
        </div>
      </div>

      <ComputersCanvas />
    </section>
  );
};

export default Hero;
