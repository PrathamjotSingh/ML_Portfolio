import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Expertise from './components/Expertise';
import Leadership from './components/Leadership';
import Beyond from './components/Beyond';
import Contact from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F1E8] text-[#20232C]">
        <Navbar />
        <main>
          <Hero />
          <Journey />
          <Projects />
          <Expertise />
          <Leadership />
          <Beyond />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
