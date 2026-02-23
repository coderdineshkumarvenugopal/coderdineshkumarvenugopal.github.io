import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-24 px-4 max-w-4xl mx-auto relative z-10 w-full mb-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center gap-4"
            >
                <h2 className="text-3xl md:text-5xl font-bold">
                    <span className="text-white">Academic</span> <span className="text-secondary">Background</span>
                </h2>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-secondary to-transparent mt-2"></div>
            </motion.div>

            <div className="space-y-8">
                {portfolioData.education.map((edu, index) => (
                    <motion.div
                        key={edu.id}
                        className="bg-surface p-8 md:p-12 rounded-3xl border border-white/5 shadow-xl hover:border-secondary/30 transition-all duration-500 group relative overflow-hidden"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        {/* Decorative background glow */}
                        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-secondary/10 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
                            <div className="w-24 h-24 shrink-0 rounded-full bg-background border border-secondary/30 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.2)] group-hover:border-primary/50 transition-colors">
                                <GraduationCap size={40} className="text-secondary group-hover:text-primary transition-colors" />
                            </div>

                            <div className="text-center md:text-left flex-1">
                                <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start gap-2 mb-2">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:text-primary transition-colors">
                                        {edu.degree}
                                    </h3>
                                    {edu.period && (
                                        <span className="shrink-0 text-sm font-semibold px-4 py-1.5 bg-white/5 rounded-full text-slate-300 border border-white/10">
                                            {edu.period}
                                        </span>
                                    )}
                                </div>

                                <h4 className="text-xl text-slate-400 font-medium mb-4">
                                    {edu.institution}
                                </h4>
                                <div className="inline-block px-5 py-2 bg-background border border-white/5 rounded-full">
                                    <span className="text-slate-300 font-semibold tracking-wide">
                                        CGPA: <span className="text-secondary font-bold">{edu.cgpa}</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Education;
