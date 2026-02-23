import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import FlipCard from '../Cards/FlipCard';

const Certifications = () => {
    return (
        <section id="certifications" className="py-24 px-4 max-w-6xl mx-auto relative z-10 w-full mb-12">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center justify-center gap-4"
            >
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-l from-secondary to-transparent mt-2 hidden sm:block"></div>
                <h2 className="text-3xl md:text-5xl font-bold text-center">
                    <span className="text-white">Licenses &</span> <span className="text-secondary">Certifications</span>
                </h2>
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-r from-secondary to-transparent mt-2 hidden sm:block"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {portfolioData.certifications.map((cert, index) => (
                    <FlipCard key={cert.id} data={cert} delay={index * 0.15} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 mt-24 flex items-center justify-center gap-4"
            >
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-l from-primary to-transparent mt-2 hidden sm:block"></div>
                <h2 className="text-3xl md:text-5xl font-bold text-center">
                    <span className="text-white">Notable</span> <span className="text-primary">Achievements</span>
                </h2>
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-r from-primary to-transparent mt-2 hidden sm:block"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {portfolioData.achievements.map((achievement, index) => (
                    <FlipCard key={achievement.id} data={achievement} delay={index * 0.15} />
                ))}
            </div>
        </section>
    );
};

export default Certifications;
