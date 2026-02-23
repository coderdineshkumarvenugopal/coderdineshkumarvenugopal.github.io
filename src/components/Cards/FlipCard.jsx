import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const FlipCard = ({ data, delay = 0 }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const Icon = data.icon; // Using the lucide icon component passed from data

    return (
        <motion.div
            className="w-full h-80 perspective-1000 cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: delay }}
            onClick={() => setIsFlipped(!isFlipped)}
            onHoverStart={() => setIsFlipped(true)}
            onHoverEnd={() => setIsFlipped(false)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-transform duration-700 ease-in-out"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
            >
                {/* Front of Card */}
                <div className="absolute inset-0 backface-hidden bg-surface border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg hover:border-primary/30 transition-colors group">
                    <div className="w-16 h-16 rounded-2xl bg-background border border-white/10 mb-6 flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
                        {Icon && <Icon size={32} />}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{data.title}</h3>
                    {data.role && <p className="text-slate-400 font-medium mb-2">{data.role}</p>}
                    {data.date && <p className="text-sm px-3 py-1 bg-white/5 rounded-full text-slate-400 border border-white/5">{data.date}</p>}
                </div>

                {/* Back of Card */}
                <div className="absolute inset-0 backface-hidden rotateY-180 bg-surface border border-primary/40 rounded-2xl p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                    <div className="overflow-y-auto pr-2 custom-scrollbar">
                        <ul className="text-sm text-slate-300 space-y-3">
                            {(data.details || data.points || ['Demonstrated excellence and deep understanding in this area.']).map((detail, idx) => (
                                <li key={idx} className="flex items-start">
                                    <span className="mr-2 mt-1 text-primary">▹</span>
                                    <span className="leading-relaxed text-left">{detail}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Links */}
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-end gap-3 z-10">
                        {(data.source || data.github) && (
                            <a href={(data.source || data.github)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="p-2 bg-background border border-white/10 rounded-full hover:text-white hover:border-white transition-colors">
                                <Github size={18} />
                            </a>
                        )}
                        {data.demo && (
                            <a href={data.demo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="p-2 bg-primary/20 text-primary border border-primary/30 rounded-full hover:bg-primary/40 transition-colors">
                                <ExternalLink size={18} />
                            </a>
                        )}
                        {/* No links placeholder text */}
                        {!data.source && !data.demo && (
                            <span className="text-xs text-slate-500 italic">Internal details</span>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default FlipCard;
