import { BrowserRouter } from "react-router-dom";

import {
  About,
  Achievement,
  Contact,
  Feedbacks,
  Hero,
  Navbar,
  Preloader,
  StarsCanvas,
  Works,
} from "./components";
import EasterEggs from "./components/EasterEggs";
import PortfolioChatbot from "./components/PortfolioChatbot";
import SkillKeyboard from "./components/SkillKeyboard";
import ReactBitsAudioProvider from "./reactbits/context/ReactBitsAudioProvider";

const App = () => {
  return (
    <ReactBitsAudioProvider>
        <Preloader>
          <BrowserRouter>
            <div
              className="relative z-0 bg-[#050816]"
              style={{ backgroundColor: "#050816" }}
            >
              <EasterEggs />
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
                <Hero />
              </div>
              <StarsCanvas />
              <About />
              <Works />
              <Achievement />
              <SkillKeyboard />
              <Feedbacks />
              <div className="relative z-0">
                <Contact />
              </div>
              <PortfolioChatbot />
            </div>
          </BrowserRouter>
        </Preloader>
      </ReactBitsAudioProvider>
  );
};

export default App;
