import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { Code2, Database, Layout, Server, Cpu, Globe, Infinity, Layers } from 'lucide-react';

const Skills = () => {
    // Categorizing the flat skills array from portfolioData
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Layout className="text-secondary mb-4" size={32} />,
            skills: portfolioData.skills.filter(s =>
                ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'Redux Toolkit', 'Tailwind CSS', 'Ant Design'].includes(s)
            )
        },
        {
            title: "Backend & Core",
            icon: <Server className="text-primary mb-4" size={32} />,
            skills: portfolioData.skills.filter(s =>
                ['Java', 'C', 'C++', 'Python', 'Spring Boot', 'REST APIs', 'Microservices', 'Hibernate'].includes(s)
            )
        },
        {
            title: "Database & Cloud",
            icon: <Database className="text-secondary mb-4" size={32} />,
            skills: portfolioData.skills.filter(s =>
                ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'AWS'].includes(s)
            )
        },
        {
            title: "DevOps & Tools",
            icon: <Infinity className="text-primary mb-4" size={32} />,
            skills: portfolioData.skills.filter(s =>
                ['Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Loki', 'Sentry'].includes(s)
            )
        }
    ];

    return (
        <section id="skills" className="py-24 px-4 max-w-6xl mx-auto relative z-10 w-full mb-12">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center justify-center gap-4"
            >
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-l from-primary to-transparent mt-2 hidden sm:block"></div>
                <h2 className="text-3xl md:text-5xl font-bold text-center">
                    <span className="text-white">Technical</span> <span className="text-primary">Skills</span>
                </h2>
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-r from-primary to-transparent mt-2 hidden sm:block"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {skillCategories.map((category, idx) => (
                    <motion.div
                        key={idx}
                        className="bg-surface p-8 rounded-3xl border border-white/5 shadow-xl hover:border-primary/30 transition-all duration-500 group relative overflow-hidden flex flex-col items-center text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                    >
                        {/* Decorative background glow */}
                        <div className={`absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 rounded-full blur-3xl transition-colors duration-700 pointer-events-none ${idx % 2 === 0 ? 'bg-secondary/10 group-hover:bg-primary/10' : 'bg-primary/10 group-hover:bg-secondary/10'}`}></div>

                        <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                            {category.icon}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-6 relative z-10 group-hover:text-primary transition-colors">{category.title}</h3>

                        <div className="flex flex-wrap justify-center gap-2 relative z-10">
                            {category.skills.map((skill, sIdx) => (
                                <span
                                    key={sIdx}
                                    className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-background border border-white/10 rounded-lg shadow-inner group-hover:border-white/20 hover:!border-primary hover:text-primary transition-all cursor-default"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Continuous Marquee (Optional extra touch) */}
            <motion.div
                className="mt-20 overflow-hidden py-4 border-y border-white/5 relative"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>

                <div className="flex gap-8 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap opacity-50 hover:opacity-100 transition-opacity">
                    {[...portfolioData.skills, ...portfolioData.skills].map((skill, idx) => (
                        <span key={`mq-${idx}`} className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-400 uppercase tracking-widest px-4">
                            {skill}
                        </span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
