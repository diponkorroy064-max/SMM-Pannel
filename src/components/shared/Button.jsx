'use client';

import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', onClick, className = '' }) {
    const baseStyles = 'px-6 py-2.5 rounded-xl font-medium transition-colors text-sm shadow-sm cursor-pointer';

    const variants = {
        primary: 'bg-gradient-to-r from-orange-500 to-amber-600 text-white border border-amber-500 hover:opacity-90',
        outline: 'border border-orange-400 text-orange-600 hover:bg-orange-50 bg-white/80'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
}

