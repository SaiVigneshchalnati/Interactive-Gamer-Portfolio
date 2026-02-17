import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Gamepad2, User, Code, Mail } from 'lucide-react';
import { Link } from 'react-scroll';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-bg/90 backdrop-blur-md border-b border-neon-purple/20' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2">
                        <Terminal className="text-neon-green w-6 h-6" />
                        <span className="text-white font-code font-bold text-xl">
                            <span className="text-neon-purple">&lt;</span>
                            SVx X Gamer
                            <span className="text-neon-purple">/&gt;</span>
                        </span>
                        <Gamepad2 className="text-neon-purple w-6 h-6 ml-1" />
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <NavLink to="hero" icon={<Terminal size={18} />} text="Start" />
                            <NavLink to="games" icon={<Gamepad2 size={18} />} text="Games" />
                            <NavLink to="about" icon={<User size={18} />} text="Skill Profile" />
                            <NavLink to="contact" icon={<Mail size={18} />} text="Connect" />
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        {/* Mobile menu button implementation can go here if needed, for now focusing on desktop structure */}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

const NavLink = ({ to, icon, text }) => (
    <Link
        to={to}
        smooth={true}
        duration={500}
        className="group flex items-center space-x-1 cursor-pointer text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all hover:bg-white/5 hover:scale-105"
    >
        <span className="group-hover:text-neon-green transition-colors">{icon}</span>
        <span className="font-game tracking-wider group-hover:text-neon-purple transition-colors">{text}</span>
    </Link>
);
