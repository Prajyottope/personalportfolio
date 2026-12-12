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
        TypeScript, Node.js, and REST APIs, I have solved 600+ LeetCode
        problems and achieved a highest contest rating of 1675. I am seeking an SDE
        internship to contribute to building scalable and reliable software
        solutions.
      </motion.p>
      <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
        <a
          href="/prajyot_resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-can-hover inline-flex min-h-12 items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700 sm:text-base"
        >
          <RiBriefcase4Fill size={18} />
          View Resume
        </a>
        <a
          ref={resumeButtonRef}
          style={magneticStyle}
          href="/prajyot_resume.pdf"
          download="Prajyot_Tope_Resume.pdf"
          className="cursor-can-hover inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-900/20 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:-translate-y-1 hover:border-blue-700 hover:bg-blue-700 hover:text-white sm:text-base"
        >
          <RiBriefcase4Fill size={18} />
          Download PDF
        </a>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
