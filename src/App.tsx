import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import About from "./components/About";
import GardenBed from "./components/GardenBed";
import PearTree from "./components/PearTree";
import Footer from "./components/Footer";
import LeafCursor from "./components/LeafCursor";
import ScrollVine from "./components/ScrollVine";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const [sprouted, setSprouted] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!sprouted && <LoadingScreen onDone={() => setSprouted(true)} />}
      </AnimatePresence>

      <LeafCursor />
      <ScrollVine />
      <ThemeToggle />

      <main>
        <Hero started={sprouted} />
        <About />
        <GardenBed />
        <PearTree />
        <Footer />
      </main>
    </MotionConfig>
  );
}
