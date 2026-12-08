import { AnimatePresence } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import usePreloaderBypass from "../../reactbits/hooks/usePreloaderBypass";
import Loader from "./loader";

const PreloaderContext = createContext();

export const usePreloader = () => {
  const context = useContext(PreloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};

const LOADING_TIME_MS = 1000;

function Preloader({ children, disabled = false }) {
  const [isLoading, setIsLoading] = useState(true);
  const bypassLoading = useCallback(() => setIsLoading(false), []);

  usePreloaderBypass({
    onBypass: bypassLoading,
    keys: ["any"],
    clickEnabled: true,
    touchEnabled: true,
    disabled: disabled || !isLoading,
  });

  useEffect(() => {
    if (disabled) {
      setIsLoading(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(
      () => setIsLoading(false),
      LOADING_TIME_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, [disabled]);

  return (
    <PreloaderContext.Provider
      value={{ isLoading, bypassLoading }}
    >
      <AnimatePresence mode="wait">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </PreloaderContext.Provider>
  );
}

export default Preloader;
