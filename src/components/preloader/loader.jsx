import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { opacity, slideUp } from "./anim";
import { usePreloader } from "./index";
import styles from "./style.module.css";

export default function Loader() {
  const { bypassLoading } = usePreloader();
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height + 300} 0 ${
    dimension.height
  }  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

  const curve = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className={styles.introduction}
      onClick={bypassLoading}
      style={{ cursor: "pointer" }}
      role="status"
      aria-label="Loading Prajyot portfolio"
    >
      {dimension.width > 0 && (
        <>
          <motion.div
            className={styles.wordmark}
            variants={opacity}
            initial="initial"
            animate="enter"
          >
            <span>prajyot</span>
            <div className={styles.wordmarkTrack} aria-hidden="true">
              <motion.span
                className={styles.wordmarkProgress}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
          </motion.div>
          <motion.div
            className={styles.skipHint}
            variants={opacity}
            initial="initial"
            animate="enter"
            transition={{ delay: 0.8 }}
          >
            Tap anywhere or press any key to skip
          </motion.div>
          <svg>
            <motion.path variants={curve} initial="initial" exit="exit" />
          </svg>
        </>
      )}
    </motion.div>
  );
}
