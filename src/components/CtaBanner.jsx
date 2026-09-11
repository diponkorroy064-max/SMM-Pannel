'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const imageVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.7, ease: 'easeOut', delay: 0.2 },
    },
};


export default function CtaBanner() {
    return (
        <section className="w-full py-16 px-6 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative w-full rounded-3xl bg-amber-50/50 border border-orange-100/80 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between overflow-hidden shadow-lg shadow-orange-500/5 min-h-[420px]"
                >
                    {/* Faint Background World Map */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                        <Image
                            src="/images/world-map.png" // Use your world map asset here
                            alt="World Map Background"
                            fill
                            className="object-cover lg:object-contain"
                        />
                    </div>

                    {/* Left Text Content */}
                    <div className="relative z-10 w-full lg:w-3/5 flex flex-col items-start text-left gap-5 mb-8 lg:mb-0">
                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight"
                        >
                            Ready to Grow Your Social Media{' '}
                            <span className="text-orange-500">in Bangladesh?</span>
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-gray-600 text-sm sm:text-base max-w-xl leading-relaxed"
                        >
                            Join over 68,000 users who are already using SMM to grow faster on
                            Facebook, Instagram, YouTube, TikTok, and more. Getting started is
                            free and takes less than 60 seconds.
                        </motion.p>

                        {/* Action Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap items-center gap-4 pt-2"
                        >
                            {/* Secondary Button */}
                            <motion.button
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-6 py-3 rounded-full border border-orange-300 bg-white text-orange-500 font-semibold text-xs sm:text-sm hover:bg-orange-50 transition-colors shadow-sm"
                            >
                                See All Services
                            </motion.button>

                            {/* Primary Gradient Button */}
                            <motion.button
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-7 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-700 text-white font-semibold text-xs sm:text-sm hover:from-orange-600 hover:to-amber-800 transition-all shadow-md shadow-orange-500/20"
                            >
                                Create Free Account
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Right Professional Model Image */}
                    <motion.div
                        variants={imageVariants}
                        className="relative lg:absolute lg:right-4 lg:-bottom-2 w-full max-w-xs sm:max-w-sm lg:max-w-md h-72 sm:h-96 lg:h-[460px] shrink-0 z-20 flex items-end justify-center pointer-events-none"
                    >
                        <Image
                            src="/cta/cta-model.png" // Replace with your exported transparent PNG model image
                            alt="Social Media Marketing Specialist"
                            fill
                            className="object-contain object-bottom"
                            priority
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

