import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

import { Download, ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="about" className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-16 px-4 overflow-hidden">

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-start text-left">

                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-8 hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-surface/50 backdrop-blur-md"
                >
                    <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(6,182,212,1)] animate-pulse"></span>
                    <span className="text-slate-300 text-sm font-medium tracking-wide">Available for Opportunities</span>
                </motion.div>

                {/* Main Name */}
                <motion.h1
                    className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white mb-2"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    {portfolioData.personal.name}
                </motion.h1>

                {/* Gradient Role Text */}
                <motion.h2
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight pb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-gradient text-glow"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Full Stack Software<br className="hidden md:block" /> Engineer.
                </motion.h2>

                {/* Description */}
                <motion.p
                    className="mt-6 max-w-2xl text-lg md:text-2xl text-slate-400 leading-relaxed font-normal"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {portfolioData.personal.description}
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                    className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                >
                    <a
                        href="#projects"
                        className="group flex items-center justify-center gap-2 px-8 py-4 bg-white text-background font-bold rounded-full transition-all hover:bg-slate-200"
                    >
                        Download Resume
                        <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                    </a>
                    <a
                        href="#contact"
                        className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/10 bg-surface/50 text-white font-medium hover:border-primary/50 transition-all backdrop-blur-md"
                    >
                        Contact Me
                        <ChevronRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
