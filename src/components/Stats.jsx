'use client';

import Image from 'next/image';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';

const statsData = [
    {
        id: 1,
        value: 321879,
        prefix: '',
        suffix: '',
        formatComma: true,
        label: 'Order Processed',
        icon: '/stats/stat-orders.png',
    },
    {
        id: 2,
        value: 6245,
        prefix: '',
        suffix: '',
        formatComma: true,
        label: 'Available Services',
        icon: '/stats/stat-services.png',
    },
    {
        id: 3,
        value: 8552,
        prefix: '',
        suffix: '',
        formatComma: true,
        label: 'Registered User',
        icon: '/stats/stat-users.png',
    },
    {
        id: 4,
        value: 1,
        prefix: '#',
        suffix: '',
        formatComma: false,
        label: 'Regional Rank',
        icon: '/stats/stat-rank.png',
    },
];

// Animated Number Counter Component
function AnimatedCounter({ value, prefix = '', suffix = '', formatComma = true }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    const spring = useSpring(0, {
        mass: 0.8,
        stiffness: 75,
        damping: 15,
    });

    const displayValue = useTransform(spring, (current) => {
        const rounded = Math.round(current);
        const formatted = formatComma ? rounded.toLocaleString() : rounded.toString();
        return `${prefix}${formatted}${suffix}`;
    });

    useEffect(() => {
        if (isInView) {
            spring.set(value);
        }
    }, [isInView, spring, value]);

    return <motion.span ref={ref}>{displayValue}</motion.span>;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export default function Stats() {
    return (
        <section className="w-full py-12 px-6 bg-slate-100">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {statsData.map((stat) => (
                    <motion.div
                        key={stat.id}
                        variants={cardVariants}
                        whileHover={{ y: -6, transition: { duration: 0.2 } }}
                        className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-gray-100/80 border border-gray-100/60 transition-shadow hover:shadow-xl hover:shadow-orange-500/5"
                    >
                        {/* 3D Icon Container */}
                        <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                            <Image
                                src={stat.icon}
                                alt={stat.label}
                                width={64}
                                height={64}
                                className="object-contain"
                            />
                        </div>

                        {/* Stat Value with Counting Animation */}
                        <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                            <AnimatedCounter
                                value={stat.value}
                                prefix={stat.prefix}
                                suffix={stat.suffix}
                                formatComma={stat.formatComma}
                            />
                        </h3>

                        {/* Stat Label */}
                        <p className="text-xs font-semibold text-orange-500 tracking-wide uppercase">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

