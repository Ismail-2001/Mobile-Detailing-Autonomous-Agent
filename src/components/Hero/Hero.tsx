import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MousePointer2, ChevronDown } from 'lucide-react';

const Hero = () => {
    const { scrollY } = useScroll();
    const yImage = useTransform(scrollY, [0, 800], [0, 300]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);
    const scale = useTransform(scrollY, [0, 800], [1, 1.1]);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-midnight">
            {/* Cinematic Background */}
            <motion.div
                style={{ y: yImage, scale }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-midnight/60 via-midnight/20 to-midnight z-10" />
                <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
                    alt="Exotic Car Background"
                    className="w-full h-[120%] object-cover opacity-70 filter brightness-75"
                />
            </motion.div>

            {/* Content */}
            <div className="container relative z-20">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="subheadline tracking-[0.7em] mb-8 block reveal-text">Architectural Detailing Studio</span>

                        <h1 className="text-7xl md:text-[10rem] serif leading-[0.85] mb-12 tracking-tighter italic">
                            Elite <br />
                            <span className="text-gold">Artistry</span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="max-w-xl mx-auto text-dim-gray text-lg md:text-xl font-light mb-16 leading-relaxed"
                        >
                            The definitive standard for automotive presentation. We don't just clean;
                            we restore the soul of your machine through precision craft.
                        </motion.p>

                        <motion.div
                            style={{ opacity }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-8"
                        >
                            <button className="btn btn-primary">
                                The Collection
                            </button>
                            <button className="btn btn-outline">
                                Book Session
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Elegant Scroll Signal */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-6"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-liquid-gold to-transparent" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-dim-gray">Begin Exploration</span>
            </motion.div>
        </section>
    );
};

export default Hero;
