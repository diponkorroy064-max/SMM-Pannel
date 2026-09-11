'use client';
import { motion } from 'framer-motion';
import Button from './shared/Button';


export default function Navbar() {
    const navLinks = ['Home', 'Services', 'Blog', 'About Us', 'Contact Us', 'API'];

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between"
        >
            {/* Logo */}
            <div className="bg-white/90 backdrop-blur-sm border border-gray-100 shadow-sm px-6 py-2 rounded-xl">
                <span className="font-bold text-orange-500 tracking-wide text-lg">LOGO</span>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((link, index) => (
                    <a
                        key={index}
                        href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                        className={`text-sm font-medium transition-colors ${link === 'Home' ? 'text-orange-500 font-semibold' : 'text-gray-600 hover:text-orange-500'
                            }`}
                    >
                        {link}
                    </a>
                ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
                <Button variant="outline">Sign In</Button>
                <Button variant="primary">Sign Up</Button>
            </div>
        </motion.header>
    );
}

