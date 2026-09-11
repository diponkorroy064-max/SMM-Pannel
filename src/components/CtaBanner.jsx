'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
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
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.7, ease: 'easeOut', delay: 0.2 },
    },
};


export default function CtaBanner() {
    return (
        <section className="w-full pt-20 pb-12 px-6 bg-white overflow-visible">
            <div className="max-w-6xl mx-auto relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative rounded-3xl bg-[#FFF8F0] border border-orange-100/80 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between shadow-lg shadow-orange-500/5 min-h-95"
                >

                    {/* Background World Map */}
                    <div className="absolute inset-0 opacity-70 pointer-events-none rounded-3xl flex items-center justify-center">
                        <Image
                            src="/images/world-map.png"
                            alt="World Map Background"
                            fill
                            className="object-contain lg:object-contain"
                        />
                    </div>

                    {/* Left Text Content */}
                    <div className="relative z-10 w-full lg:w-7/12 flex flex-col items-start text-left gap-5 mb-8 lg:mb-0">
                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-[1.15]"
                        >
                            Ready to Grow Your Social Media{' '}
                            <span className="text-orange-500">in Bangladesh?</span>
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-gray-600 text-sm sm:text-base max-w-lg leading-relaxed"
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
                            <motion.button
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-6 py-3 rounded-xl border border-orange-300 bg-white text-orange-500 font-semibold text-xs sm:text-sm hover:bg-orange-50 transition-colors shadow-sm"
                            >
                                See All Services
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-7 py-3 rounded-xl bg-linear-to-r from-orange-500 to-amber-700 text-white font-semibold text-xs sm:text-sm hover:from-orange-600 hover:to-amber-800 transition-all shadow-md shadow-orange-500/20"
                            >
                                Create Free Account
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Right Professional Model Imae */}
                    <motion.div
                        variants={imageVariants}
                        className="relative lg:absolute lg:right-6 lg:bottom-0 w-full lg:w-105 h-80 sm:h-96 lg:h-115 lg:-top-20 shrink-0 z-20 flex items-end justify-center pointer-events-none"
                    >
                        <Image
                            src="/cta/cta-model.png"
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
