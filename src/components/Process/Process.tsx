import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        num: 'I',
        title: 'The Inspection',
        text: 'A forensic analysis of your vehicle’s skin using spectrum-specific lighting to reveal every micro-imperfection.',
        img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop'
    },
    {
        num: 'II',
        title: 'Purification',
        text: 'Chemical and mechanical decontamination to remove all environmental pollutants from the paint pores.',
        img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=1000&auto=format&fit=crop'
    },
    {
        num: 'III',
        title: 'Correction',
        text: 'Master-level paint leveling to restore the clear coat to a factory-flawless mirror reflection.',
        img: 'https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=1000&auto=format&fit=crop'
    },
    {
        num: 'IV',
        title: 'Preservation',
        text: 'The application of molecular-level protection to ensure the gloss remains permanent.',
        img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop'
    }
];

const Process = () => {
    return (
        <section id="philosophy" className="section-pad bg-midnight">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
                    {/* Sticky Left */}
                    <div className="lg:sticky lg:top-40 h-fit">
                        <span className="subheadline">Our Protocol</span>
                        <h2 className="text-6xl md:text-8xl serif mb-10 leading-[0.9] italic">The Science <br /> of Gloss</h2>
                        <p className="text-dim-gray text-xl font-light mb-16 max-w-md">
                            Our four-stage protocol ensures your vehicle leaves our hands in a condition
                            that transcends the showroom floor.
                        </p>
                        <div className="w-full aspect-square bg-charcoal rounded-lg overflow-hidden relative">
                            <motion.img
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 20, repeat: Infinity }}
                                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop"
                                className="w-full h-full object-cover opacity-50 grayscale"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-liquid-gold/20 to-transparent" />
                        </div>
                    </div>

                    {/* Right Scroll */}
                    <div className="flex flex-col gap-40">
                        {steps.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ margin: "-100px" }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="group"
                            >
                                <div className="flex items-end gap-6 mb-8">
                                    <span className="text-7xl md:text-9xl serif italic text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                                        {s.num}
                                    </span>
                                    <div className="h-[2px] w-0 group-hover:w-full bg-gold-grad transition-all duration-1000 origin-left mb-6" />
                                </div>
                                <h3 className="text-4xl serif mb-6">{s.title}</h3>
                                <p className="text-dim-gray text-lg leading-relaxed mb-10 font-light group-hover:text-white transition-colors">
                                    {s.text}
                                </p>
                                <div className="w-full h-[300px] overflow-hidden rounded-md grayscale group-hover:grayscale-0 transition-all duration-700">
                                    <img src={s.img} className="w-full h-full object-cover" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
