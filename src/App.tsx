import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Process from './components/Process/Process';
import Gallery from './components/Gallery/Gallery';
import Footer from './components/Footer/Footer';
import ChatAgent from './components/ChatAgent';

const App: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 10,
      y: mousePosition.y - 10,
      transition: { type: "spring", stiffness: 500, damping: 28, mass: 0.5 }
    },
    hover: {
      height: 60,
      width: 60,
      x: mousePosition.x - 30,
      y: mousePosition.y - 30,
      backgroundColor: "white",
      mixBlendMode: "difference" as const,
      transition: { type: "spring", stiffness: 500, damping: 28, mass: 0.5 }
    }
  };

  return (
    <div className="bg-midnight selection:bg-liquid-gold selection:text-midnight overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="cursor hidden lg:block"
        variants={variants}
        animate={cursorVariant}
      />

      <Navbar />

      <main>
        <Hero />

        {/* Elite Divider Section */}
        <section className="py-32 bg-midnight">
          <div className="container overflow-hidden">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "-100%" }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex whitespace-nowrap gap-20 items-center opacity-10"
            >
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-9xl md:text-[15rem] serif tracking-tighter italic">
                  ELITE PERFORMANCE & RESTORATION
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        <Process />

        {/* Cinematic Breakout */}
        <section className="h-[80vh] w-full relative overflow-hidden">
          <motion.div
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight" />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-4xl md:text-7xl serif italic mb-8">Uncompromising Detail</h2>
              <p className="text-dim-gray tracking-[.5em] uppercase text-xs">Since 2012</p>
            </div>
          </div>
        </section>

        <Services />
        <Gallery />

        {/* Trust Signature */}
        <section className="section-pad bg-onyx">
          <div className="container flex flex-col items-center text-center">
            <span className="subheadline mb-20">The Signature</span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="text-5xl md:text-8xl serif italic mb-20 max-w-5xl"
            >
              "Automotive perfection is not a service. It is a promise."
            </motion.h2>
            <div className="w-24 h-[1px] bg-liquid-gold mb-8" />
            <p className="font-serif italic text-2xl text-dim-gray">Founder, Elite Mobile</p>
          </div>
        </section>

        {/* Dramatic Final Call */}
        <section className="h-screen w-full relative flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1554223351-7f0ad0233633?q=80&w=2070&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-midnight/80" />
          <div className="container relative z-10 text-center">
            <h2 className="text-6xl md:text-[8rem] serif leading-none mb-12 italic">The Best <br /> or Nothing.</h2>
            <button
              className="btn btn-primary px-16 py-8 text-lg"
              onMouseEnter={() => setCursorVariant("hover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              Schedule Inquiry
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <ChatAgent />
    </div>
  );
};

export default App;
