import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-baseline group">
                    <span className="text-2xl font-bold text-white tracking-tighter">DK</span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full ml-0.5 group-hover:scale-150 transition-transform duration-300 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex flex-1 justify-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200 tracking-wide uppercase"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Action Button */}
                <div className="hidden md:block">
                    <a
                        href="#contact"
                        className="px-5 py-2 rounded-full border border-white/10 hover:border-primary/50 text-white text-sm font-medium transition-all duration-300 flex items-center gap-2 group"
                    >
                        Resume
                        <span className="w-1.5 h-1.5 bg-primary rounded-full group-hover:shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all"></span>
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-slate-300 hover:text-white focus:outline-none"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 w-full glass-nav border-t border-white/5 py-4 px-4 flex flex-col space-y-4 shadow-xl"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-slate-300 hover:text-primary transition-colors pl-2"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="mt-4 px-5 py-3 rounded-xl border border-white/10 text-center text-white hover:bg-white/5 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
