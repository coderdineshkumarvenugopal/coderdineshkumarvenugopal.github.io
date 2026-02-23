import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import FlipCard from '../Cards/FlipCard';

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-4 max-w-6xl mx-auto relative z-10 w-full relative">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center gap-4"
            >
                <h2 className="text-3xl md:text-5xl font-bold">
                    <span className="text-primary">Featured</span> <span className="text-white">Projects</span>
                </h2>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-transparent mt-2"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {portfolioData.projects.map((project, index) => (
                    <FlipCard key={project.id} data={project} delay={index * 0.15} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
