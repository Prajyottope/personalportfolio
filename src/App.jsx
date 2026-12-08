import {
  About,
  Achievement,
  Contact,
  Feedbacks,
  Hero,
  Navbar,
  Preloader,
  Works,
} from "./components";
import EasterEggs from "./components/EasterEggs";
import PortfolioChatbot from "./components/PortfolioChatbot";
import LeetCodePage from "./components/LeetCodePage";
import SkillKeyboard from "./components/SkillKeyboard";
import ReactBitsAudioProvider from "./reactbits/context/ReactBitsAudioProvider";

const App = () => (
  <ReactBitsAudioProvider>
    <Preloader>
      <div className="relative z-0 min-h-screen bg-white text-neutral-900">
        <EasterEggs />
        <Navbar />
        <Hero />
        <LeetCodePage />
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
    </Preloader>
  </ReactBitsAudioProvider>
);

export default App;
