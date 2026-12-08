import { motion } from "framer-motion";
import React from "react";
import { RiBriefcase4Fill } from "react-icons/ri";
import { Tilt } from "react-tilt";
import { SectionWrapper } from "../hoc";
import useMagnetic from "../reactbits/hooks/useMagnetic";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="xs:w-[255px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-white rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col shadow-lg shadow-neutral-900/10"
      >
        <img
          src={icon}
          alt="web-development"
          className="w-16 h-16 object-contain"
        />

        <h3 className="text-neutral-950 text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  const { ref: resumeButtonRef, style: magneticStyle } = useMagnetic({
    radius: 100,
    strength: 0.3,
  });

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[15px] sm:text-[17px] max-w-3xl leading-[28px] sm:leading-[32px]"
      >
        I'm Tope Prajyot Bhausaheb, a Computer Science undergraduate at VIT-AP
        University with strong problem-solving skills and a solid foundation in
        Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS,
        Operating Systems, and Computer Networks. Proficient in Java with
        hands-on experience building full-stack applications using React.js,
        TypeScript, Node.js, and REST APIs, I have solved 700+ LeetCode
        problems and achieved a 1650+ contest rating. I am seeking an SDE
        internship to contribute to building scalable and reliable software
        solutions.
      </motion.p>
      <button
        ref={resumeButtonRef}
        style={magneticStyle}
        className="mt-8 sm:mt-10 px-6 py-3.5 text-white bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 rounded-xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
        onClick={() => {
          window.location.href =
            "mailto:prajyottope37@gmail.com?subject=Resume%20Request";
        }}
      >
        <span className="font-semibold flex gap-2 items-center text-sm sm:text-base">
          <RiBriefcase4Fill size={18} />
          Download Resume
        </span>
      </button>
    </>
  );
};

export default SectionWrapper(About, "about");
