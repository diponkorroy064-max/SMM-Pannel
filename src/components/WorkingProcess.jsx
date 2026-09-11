'use client';

import { motion } from 'framer-motion';

const steps = [
    {
        number: '01',
        title: 'Create Account',
        description:
            'Sign up quickly using your email or social login and get instant access to all TrendEvo services. Manage and track your orders easily from a single dashboard.',
    },
    {
        number: '02',
        title: 'Add Funds',
        description:
            'Deposit funds securely via credit/debit card, bank transfer, or cryptocurrency. Your wallet is credited instantly so you can start placing orders immediately.',
    },
    {
        number: '03',
        title: 'Select Service',
        description:
            'Select from Instagram, TikTok, YouTube, or Facebook services with clear pricing, delivery times, and reliability stats. Pick the package that fits your growth goals perfectly.',
    },
    {
        number: '04',
        title: 'Place your order',
        description:
            'Enter your account details, select the desired quantity, and submit your order. Real-time validation ensures everything is accurate and ready to process quickly.',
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

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            delay: i * 0.15,
            ease: 'easeOut',
        },
    }),
};

export default function WorkingProcess() {
    return (
        <section className="relative w-full py-20 px-6 bg-[radial-gradient(ellipse_at_top_left,#FFC7AC_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,#FFC7AC_0%,transparent_50%)] bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col items-center relative">

                {/* Header Section */}
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center mb-10"
                >
                    {/* Badge */}
                    <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3">
                        WORKING PROCESS
                    </span>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Grow Your <span className="text-orange-500">Socials</span> in 4 Simple Steps
                    </h2>

                    {/* Subtitle */}
                    <p className="text-gray-500 text-sm md:text-base max-w-5xl leading-relaxed">
                        A simple and efficient process designed to deliver fast and reliable results. Just place your order, and our system will handle the rest to help grow your social media presence smoothly.
                    </p>
                </motion.div>

                {/* 2x2 Steps Grid Container */}
                <div className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                    {/* Central Logo Circle with Orbiting Dots (Visible on medium+ screens) */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-28 h-28 rounded-full bg-orange-100/70 border border-orange-200 shadow-lg backdrop-blur-md items-center justify-center"
                    >
                        {/* Continuous Clockwise Rotating Wrapper with Track Shadow */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                repeat: Infinity,
                                duration: 8,
                                ease: 'linear',
                            }}
                            className="absolute inset-0 w-full h-full rounded-full border border-dashed border-orange-300/60 drop-shadow-[0_0_10px_rgba(249,115,22,0.35)]"
                        >
                            {/* Dot 1 - Top Orbit Position */}
                            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-orange-500 border border-white" />

                            {/* Dot 2 - Bottom Orbit Position */}
                            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-orange-500 border border-white" />
                        </motion.div>

                        {/* Central H Badge */}
                        <div className="w-14 h-14 rounded-full bg-linear-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white font-black text-2xl shadow-md z-10">
                            H
                        </div>
                    </motion.div>

                    {/* Step Cards */}
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-orange-100/80 shadow-lg shadow-orange-500/5 flex flex-col justify-between hover:shadow-xl hover:shadow-orange-500/10 transition-shadow duration-300 relative overflow-hidden group"
                        >
                            {/* Subtle Decorative Pattern overlay */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-100/30 rounded-bl-full pointer-events-none transition-transform duration-300 group-hover:scale-110" />

                            <div>
                                {/* Step Number */}
                                <span className="text-4xl font-extrabold text-orange-500 block mb-2">
                                    {step.number}
                                </span>

                                {/* Step Title */}
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {step.title}
                                </h3>

                                {/* Step Description */}
                                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

