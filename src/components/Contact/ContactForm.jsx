import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../../data/portfolioData';
import { Linkedin, Github, Code2, Send, Calendar, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const ContactForm = () => {
    const form = useRef();
    const [status, setStatus] = useState('idle');

    useEffect(() => {
        if (status === 'success' || status === 'error') {
            const timer = setTimeout(() => setStatus('idle'), 3000);
            return () => clearTimeout(timer);
        }
    }, [status]);

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('loading');

        // Replace with your actual EmailJS credentials
        const SERVICE_ID = 'service_fex6ehk';
        const TEMPLATE_ID = 'template_7r7btzr';
        const PUBLIC_KEY = '_qG3KMAuqlClhrr--';

        // if (SERVICE_ID === 'service_fex6ehk') {
        //     setTimeout(() => setStatus('success'), 1500);
        //     return;
        // }

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then(() => {
                setStatus('success');
                form.current.reset();
            }, (error) => {
                setStatus('error');
            });
    };

    return (
        <section id="contact" className="py-24 px-4 max-w-6xl mx-auto relative z-10 w-full mb-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex items-center justify-center gap-4"
            >
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-l from-primary to-transparent mt-2 hidden sm:block"></div>
                <h2 className="text-3xl md:text-5xl font-bold text-center">
                    <span className="text-white">Get In</span> <span className="text-primary">Touch</span>
                </h2>
                <div className="h-0.5 w-16 md:w-32 bg-gradient-to-r from-primary to-transparent mt-2 hidden sm:block"></div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Contact Info & Socials */}
                <motion.div
                    className="flex flex-col space-y-8"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="bg-surface p-8 rounded-3xl border border-white/5 shadow-xl hover:border-primary/30 transition-all duration-500 relative overflow-hidden group">
                        {/* Decorative background glow */}
                        <div className="absolute top-0 left-0 -mt-16 -ml-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors duration-700 pointer-events-none"></div>

                        <h3 className="text-2xl font-bold text-white mb-4 relative z-10">Let's Connect</h3>
                        <p className="text-slate-400 mb-8 leading-relaxed relative z-10">
                            I'm open to discussing new projects, creative ideas or opportunities to be part of your visions. Feel free to reach out!
                        </p>

                        <a
                            href="https://calendly.com/dineshkumarvenugopal3/30min"
                            target="_blank"
                            rel="noreferrer"
                            className="relative z-10 flex items-center justify-center gap-3 w-full py-4 px-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] mb-8 hover:-translate-y-1"
                        >
                            <Calendar size={20} />
                            Instant Google Meet
                        </a>

                        <div className="flex gap-4 relative z-10">
                            <a href={portfolioData.personal.socials.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-background border border-white/10 hover:border-primary/50 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-lg hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                                <Linkedin size={20} />
                            </a>
                            <a href={portfolioData.personal.socials.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-background border border-white/10 hover:border-primary/50 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-lg hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                                <Github size={20} />
                            </a>
                            <a href={portfolioData.personal.socials.leetcode} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-background border border-white/10 hover:border-primary/50 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-lg hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                                <Code2 size={20} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Email Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <form ref={form} onSubmit={sendEmail} className="bg-surface p-8 rounded-3xl border border-white/5 shadow-xl flex flex-col gap-6 relative overflow-hidden group hover:border-secondary/30 transition-all duration-500">
                        {/* Decorative background glow */}
                        <div className="absolute bottom-0 right-0 -mb-16 -mr-16 w-64 h-64 bg-secondary/10 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700 pointer-events-none"></div>

                        <div className="relative z-10">
                            <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                            <input type="text" name="user_name" id="name" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder-slate-600 shadow-inner" placeholder="John Doe" />
                        </div>

                        <div className="relative z-10">
                            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Your Email</label>
                            <input type="email" name="user_email" id="email" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder-slate-600 shadow-inner" placeholder="john@example.com" />
                        </div>

                        <div className="relative z-10">
                            <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                            <textarea name="message" id="message" rows="5" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none placeholder-slate-600 shadow-inner" placeholder={`Hello ${portfolioData.personal.name.split(' ')[0]}...`}></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="relative z-10 w-full py-4 bg-white text-background font-bold rounded-xl hover:bg-slate-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:shadow-none hover:-translate-y-0.5"
                        >
                            {status === 'idle' && <><Send size={18} /> Send Message</>}
                            {status === 'loading' && <><Loader2 size={18} className="animate-spin text-primary" /> Sending...</>}
                            {status === 'success' && <><CheckCircle size={18} className="text-green-600" /> Sent Successfully</>}
                            {status === 'error' && <><AlertCircle size={18} className="text-accent" /> Failed to Send</>}
                        </button>
                    </form>
                </motion.div>

            </div>
        </section>
    );
};

export default ContactForm;
