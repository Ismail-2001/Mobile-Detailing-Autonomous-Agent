import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot, Sparkles } from 'lucide-react';
import { useAgent } from '../hooks/useAgent';

const ChatAgent: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const { messages, sendMessage, isLoading } = useAgent();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        sendMessage(input);
        setInput('');
    };

    return (
        <div className="fixed bottom-8 right-8 z-[1001]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-[380px] h-[550px] bg-onyx border border-glass-border rounded-2xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
                    >
                        {/* Header */}
                        <div className="p-4 bg-glass border-b border-glass-border flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gold-grad flex items-center justify-center">
                                    <Sparkles className="text-midnight w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-satin-silver font-semibold text-sm">Elite Concierge</h3>
                                    <p className="text-liquid-gold text-[10px] uppercase tracking-widest font-bold">AI Business Agent</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-dim-gray hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
                        >
                            {messages.length === 0 && (
                                <div className="text-center py-10">
                                    <p className="text-dim-gray text-sm italic">How can Elite Mobile Detailing help you today?</p>
                                </div>
                            )}
                            {messages.map((m, i) => (
                                <div
                                    key={i}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user'
                                            ? 'bg-liquid-gold text-midnight rounded-tr-none'
                                            : 'bg-charcoal text-satin-silver border border-glass-border rounded-tl-none'
                                        }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-charcoal text-satin-silver p-3 rounded-2xl rounded-tl-none border border-glass-border">
                                        <motion.div
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{ repeat: Infinity, duration: 1.5 }}
                                            className="flex gap-1"
                                        >
                                            <div className="w-1.5 h-1.5 bg-liquid-gold rounded-full" />
                                            <div className="w-1.5 h-1.5 bg-liquid-gold rounded-full" />
                                            <div className="w-1.5 h-1.5 bg-liquid-gold rounded-full" />
                                        </motion.div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 bg-glass border-t border-glass-border">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type your message..."
                                    className="w-full bg-charcoal border border-glass-border rounded-xl py-3 px-4 pr-12 text-satin-silver text-sm focus:outline-none focus:border-liquid-gold transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-liquid-gold hover:text-white transition-colors disabled:opacity-50"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 bg-gold-grad rounded-full shadow-2xl flex items-center justify-center text-midnight transition-transform"
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </motion.button>
        </div>
    );
};

export default ChatAgent;
