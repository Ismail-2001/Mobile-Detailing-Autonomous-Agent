import React from 'react';
import { Smartphone, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-onyx pt-32 pb-12 border-t border-white/5">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-azure-grad rounded-lg flex items-center justify-center">
                                <ShieldCheck className="text-white" size={24} />
                            </div>
                            <span className="serif text-3xl font-bold tracking-tighter">ELITE<span className="text-dim-gray font-light ml-2">MOBILE</span></span>
                        </div>
                        <p className="text-dim-gray text-lg max-w-sm mb-12 font-light">
                            Redefining automotive care through architectural precision
                            and uncompromising integrity.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-full border border-steel flex items-center justify-center text-dim-gray hover:text-satin-silver hover:border-satin-silver transition-all">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="serif text-xl mb-8">Studio Services</h4>
                        <ul className="flex flex-col gap-4 text-dim-gray font-light">
                            <li><a href="#" className="hover:text-liquid-gold transition-colors">Ceramic Coating</a></li>
                            <li><a href="#" className="hover:text-liquid-gold transition-colors">Paint Correction</a></li>
                            <li><a href="#" className="hover:text-liquid-gold transition-colors">Interior Sanctuary</a></li>
                            <li><a href="#" className="hover:text-liquid-gold transition-colors">Maintenance Program</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="serif text-xl mb-8">Newsletter</h4>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-midnight border-b border-steel py-4 pr-12 text-sm focus:border-liquid-gold outline-none transition-colors"
                            />
                            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-liquid-gold hover:text-satin-silver transition-colors">
                                SUBMIT
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-steel">
                        © 2026 Elite Mobile Detailing. All Rights Reserved.
                    </p>
                    <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] text-steel font-bold">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
