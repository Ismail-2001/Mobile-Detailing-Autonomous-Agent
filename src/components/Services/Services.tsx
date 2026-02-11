import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Droplets, Gauge } from 'lucide-react';

const services = [
    {
        title: 'The Mirror Finish',
        category: 'Paint Correction',
        desc: 'Multi-stage abrasive leveling to eliminate micro-imperfections.',
        img: 'https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=2070&auto=format&fit=crop',
        span: 'lg'
    },
    {
        title: 'Nano-Armor',
        category: 'Ceramic Coating',
        desc: 'Bespoke chemical bonding for permanent surface integrity.',
        img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop',
        span: 'sm'
    },
    {
        title: 'Interior Sanctuary',
        category: 'Detailing',
        desc: 'Meticulous leather preservation and restorative deep cleaning.',
        img: 'https://images.unsplash.com/photo-1620216503932-581363654497?q=80&w=2070&auto=format&fit=crop',
        span: 'sm'
    }
];

const ServicesPlaceholder = () => {
    return (
        <section className="section-pad bg-midnight">
            <div className="container">
                <div className="mb-32">
                    <span className="subheadline">Our Expertise</span>
                    <h2 className="text-6xl md:text-8xl serif italic leading-none">THE COLLECTION</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className={`relative overflow-hidden cursor-pointer group rounded-lg ${s.span === 'lg' ? 'md:col-span-8' : 'md:col-span-4'
                                } h-[600px]`}
                        >
                            <div className="absolute inset-0 bg-black/40 z-10 transition-colors group-hover:bg-black/20" />
                            <img
                                src={s.img}
                                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]"
                            />
                            <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end">
                                <span className="text-[10px] uppercase tracking-[0.5em] text-liquid-gold mb-4">{s.category}</span>
                                <h3 className="text-4xl serif text-white mb-6 group-hover:italic transition-all">{s.title}</h3>
                                <p className="text-dim-gray max-w-sm group-hover:text-white transition-colors">
                                    {s.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesPlaceholder;
