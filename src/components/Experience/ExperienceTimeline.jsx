import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { Briefcase, Calendar } from 'lucide-react';

const ExperienceTimeline = () => {
    return (
        <section id="experience" className="py-24 px-4 max-w-4xl mx-auto relative z-10 w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center gap-4"
            >
                <h2 className="text-3xl md:text-5xl font-bold">
                    <span className="text-primary">Experience</span> <span className="text-white">Journey</span>
                </h2>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-transparent mt-2"></div>
            </motion.div>

            <div className="relative border-l-2 border-dashed border-white/10 ml-6 md:ml-12 pl-8 md:pl-12 space-y-16">
                {portfolioData.experience.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        className="relative"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                        {/* Timeline Node */}
                        <div className="absolute -left-[53px] md:-left-[69px] top-0 w-10 h-10 rounded-xl bg-surface border border-white/10 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
                            <Briefcase size={18} className="text-primary" />
                        </div>

                        {/* Card */}
                        <div className="group bg-surface p-6 md:p-8 rounded-2xl border border-white/5 shadow-xl hover:border-white/10 transition-all hover:-translate-y-1">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                                        {exp.role}
                                    </h3>
                                    <h4 className="text-lg text-primary font-medium">{exp.company}</h4>
                                </div>
                                <div className="flex items-center gap-2 text-slate-400 text-sm font-medium px-4 py-1.5 rounded-full bg-white/5 border border-white/5 whitespace-nowrap mt-2 md:mt-0 w-fit">
                                    <Calendar size={14} />
                                    <span>{exp.duration}</span>
                                </div>
                            </div>
                            <p className="text-slate-400 leading-relaxed text-[15px]">{exp.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default ExperienceTimeline;
