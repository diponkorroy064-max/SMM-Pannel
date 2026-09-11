'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './shared/Button';
import Image from 'next/image';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navLinks = ['Home', 'Services', 'Blog', 'About Us', 'Contact Us', 'API'];

    const toggleMenu = () => setIsOpen((prev) => !prev);

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between"
        >
            {/* Logo */}
            <div className="shadow-sm z-20">
                <Image width={100} height={100} src={'/images/logo.png'} alt="logo" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((link, index) => (
                    <a
                        key={index}
                        href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                        className={`text-sm font-medium transition-colors ${link === 'Home'
                                ? 'text-orange-500 font-semibold'
                                : 'text-gray-600 hover:text-orange-500'
                            }`}
                    >
                        {link}
                    </a>
                ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center gap-3">
                <Button variant="outline">Sign In</Button>
                <Button variant="primary">Sign Up</Button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex md:hidden items-center gap-2 z-20">
                <button
                    onClick={toggleMenu}
                    aria-label="Toggle Menu"
                    className="p-2 rounded-lg text-gray-700 hover:text-orange-500 focus:outline-none cursor-pointer"
                >
                    {isOpen ? <HiX className="w-7 h-7" /> : <HiMenu className="w-7 h-7" />}
                </button>
            </div>

            {/* Full Width Mobile Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-xl py-6 px-6 flex flex-col gap-5 md:hidden z-10"
                    >
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-base font-medium transition-colors ${link === 'Home'
                                            ? 'text-orange-500 font-semibold'
                                            : 'text-gray-700 hover:text-orange-500'
                                        }`}
                                >
                                    {link}
                                </a>
                            ))}
                        </nav>

                        <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                            <Button variant="outline" className="w-full">
                                Sign In
                            </Button>
                            <Button variant="primary" className="w-full">
                                Sign Up
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
