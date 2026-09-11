'use client';

import { motion } from 'framer-motion';
import { FaLock, FaRobot, FaChartLine, FaTrophy } from 'react-icons/fa';

const advantagesData = [
    {
        id: 'password',
        icon: <FaLock className="text-purple-500 text-3xl" />,
        iconBg: 'bg-purple-50 border-purple-100',
        title: 'We Never Ask for Your Password',
        description:
            "You give us your username or profile link. That's it. We can't access your account. When you buy followers from us, we're accessing your public profile. The same profile millions of people can already see.",
        highlightText: 'Zero security risk.',
        highlightColor: 'text-emerald-500 font-semibold',
    },
    {
        id: 'real-users',
        icon: <FaRobot className="text-indigo-500 text-3xl" />,
        iconBg: 'bg-indigo-50 border-indigo-100',
        title: 'We Use Real Users, Not Bots',
        description:
            'This is the difference between safe and unsafe SMM services. Unsafe services use bots, fake accounts, and empty profiles. Instagram, Facebook, and YouTube algorithms detect these instantly. That\'s when bans happen. ➡',
        highlightText: null,
    },
    {
        id: 'deliver-gradually',
        icon: <FaChartLine className="text-pink-500 text-3xl" />,
        iconBg: 'bg-pink-50 border-pink-100',
        title: 'We Deliver Gradually',
        description:
            'Imagine gaining 5,000 followers overnight. That looks suspicious. Algorithms notice. They flag your account. We spread delivery over time. 5,000 followers arrive over 2-4 days, not 2 hours. This makes growth look natural. Social media algorithms see steady growth, not sudden spikes.',
        highlightText: null,
    },
    {
        id: 'track-record',
        icon: <FaTrophy className="text-amber-500 text-3xl" />,
        iconBg: 'bg-amber-50 border-amber-100',
        title: 'Our Track Record',
        description:
            '321,879 completed orders. Not a single customer has reported an account ban caused by our services. That\'s not luck. We follow platform guidelines. We understand how Instagram, Facebook, YouTube, and TikTok detect fake activity. We stay within those boundaries.',
        highlightText: null,
    },
];

// Animation Variants
const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, staggerChildren: 0.15 },
    },
};

const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Advantages() {
    return (
        <section className="relative w-full py-20 px-6 bg-white overflow-hidden">
            {/* Top Left Wavy Background Shape */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200/40 via-amber-100/30 to-transparent rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3 pointer-events-none" />

            {/* Bottom Right Wavy Background Shape */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-orange-300/30 via-amber-100/20 to-transparent rounded-full blur-3xl translate-x-1/4 translate-y-1/4 pointer-events-none" />

            <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">

                {/* Section Header */}
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    {/* Badge */}
                    <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3">
                        ADVANTAGES
                    </span>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Advantages of using <span className="text-orange-500">our panel services</span>
                    </h2>

                    {/* Subtitle */}
                    <p className="text-gray-500 text-xs md:text-sm max-w-xl leading-relaxed">
                        Find clear and simple explanations to the most common questions about our services, payments, orders, and account management.
                    </p>
                </motion.div>

                {/* 2x2 Responsive Grid */}
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                >
                    {advantagesData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            className="bg-white rounded-3xl p-8 border border-orange-100/80 shadow-xl shadow-orange-500/5 flex flex-col items-start gap-4 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10"
                        >
                            {/* Icon Container */}
                            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-sm ${item.iconBg}`}>
                                {item.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg md:text-xl font-bold text-gray-900">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                                {item.description}
                                {item.highlightText && (
                                    <>
                                        <br />
                                        <span className={`inline-block mt-2 ${item.highlightColor}`}>
                                            {item.highlightText}
                                        </span>
                                    </>
                                )}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

