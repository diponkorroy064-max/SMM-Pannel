'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const statsData = [
    {
        id: 1,
        value: '321,879',
        label: 'Order Processed',
        icon: '/stats/stat-orders.png', // Replace with your Figma icon asset path
    },
    {
        id: 2,
        value: '6,245',
        label: 'Available Services',
        icon: '/stats/stat-services.png', // Replace with your Figma icon asset path
    },
    {
        id: 3,
        value: '8,552',
        label: 'Registered User',
        icon: '/stats/stat-users.png', // Replace with your Figma icon asset path
    },
    {
        id: 4,
        value: '#1',
        label: 'Regional Rank',
        icon: '/stats/stat-rank.png', // Replace with your Figma icon asset path
    },
];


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
        <section className="w-full py-12 px-6 bg-slate-50/50">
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

                        {/* Stat Value */}
                        <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                            {stat.value}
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

