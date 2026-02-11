import React from 'react';
import { motion } from 'framer-motion';

const images = [
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b428?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542362567-b054cc42695f?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?q=80&w=2072&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=2069&auto=format&fit=crop'
];

const Gallery = () => {
    return (
        <section id="gallery" className="section-pad bg-midnight">
            <div className="container">
                <div className="text-center mb-20">
                    <span className="subheadline">The Exhibition</span>
                    <h2 className="text-5xl md:text-8xl serif mb-6">CURATED REFINEMENT</h2>
                    <div className="w-24 h-[1px] bg-liquid-gold mx-auto" />
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                    {images.map((src, idx) => (
                        <motion.div
                            key={src}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="relative mb-6 rounded-xl overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={src}
                                alt="Detailing Result"
                                className="w-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                            />
                            <div className="absolute inset-0 bg-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                                <span className="text-[10px] uppercase tracking-widest text-liquid-gold mb-2">Signature Coating</span>
                                <h4 className="serif text-2xl">Hyper-Gloss Finish</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
