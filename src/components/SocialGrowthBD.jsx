'use client';
import { motion } from 'framer-motion';

const growthPhases = [
    {
        timeline: 'Weeks 1-2',
        whatYouDo: 'Use SMM services to build initial followers and engagement',
        whyItWorks: 'Creates baseline credibility and improves first impression',
        costOrTime: '৳2,000–5,000',
    },
    {
        timeline: 'Weeks 3-4',
        whatYouDo: 'Start posting consistent, high-quality content',
        whyItWorks: 'Larger follower base increases organic engagement',
        costOrTime: 'Mostly content effort',
    },
    {
        timeline: 'Months 2-3',
        whatYouDo: 'Continue content + light support if needed',
        whyItWorks: 'Faster reach, better algorithm response',
        costOrTime: 'Reduced SMM usage',
    },
    {
        timeline: 'Months 3-6',
        whatYouDo: 'Focus mainly on organic growth',
        whyItWorks: 'Strong engagement pushes content naturally',
        costOrTime: 'Minimal or no SMM needed',
    },
];


// Animation Variants---
const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, staggerChildren: 0.15 },
    },
};

const cardContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};



export default function SocialGrowthBD() {
    return (
        <section className="w-full py-20 px-6 bg-slate-50/50 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Animated Header */}
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    {/* Top Badge */}
                    <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3">
                        GROWTH
                    </span>

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                        Growing on Social Media in <span className="text-orange-500">Bangladesh</span>
                    </h2>

                    {/* Subtitle */}
                    <p className="text-gray-500 text-xs md:text-sm max-w-2xl leading-relaxed">
                        The smartest way to grow is by combining SMM support with real content. You use SMM at the beginning for momentum, then let organic growth take over.
                    </p>
                </motion.div>

                {/* 4 Phase Cards Grid */}
                <motion.div
                    variants={cardContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {growthPhases.map((phase, index) => (
                        <motion.div
                            key={index}
                            variants={cardItemVariants}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            className="bg-white rounded-3xl p-5 border border-orange-200/80 shadow-xl shadow-orange-500/5 flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10"
                        >
                            {/* Timeline Gradient Header Pill */}
                            <div className="w-full bg-gradient-to-r from-orange-400 to-amber-700 text-white font-medium text-xs md:text-sm py-2 px-4 rounded-xl text-center shadow-md shadow-orange-500/20 mb-6">
                                {phase.timeline}
                            </div>

                            {/* Step Card Inner Sections Container */}
                            <div className="w-full flex flex-col gap-4 relative">

                                {/* Vertical Dashed Line Connector Behind Nodes */}
                                <div className="absolute left-[29px] top-6 bottom-6 w-[1px] border-l-2 border-dashed border-orange-300/60 z-0" />

                                {/* 01 What You Do */}
                                <div className="relative z-10 bg-slate-50/80 rounded-2xl p-4 border border-gray-100 flex flex-col gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-white border border-orange-200 text-orange-500 font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                                            01
                                        </span>
                                        <h4 className="text-sm font-bold text-orange-500">
                                            What You Do
                                        </h4>
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed pl-9">
                                        {phase.whatYouDo}
                                    </p>
                                </div>

                                {/* 02 Why it Works */}
                                <div className="relative z-10 bg-slate-50/80 rounded-2xl p-4 border border-gray-100 flex flex-col gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-white border border-orange-200 text-orange-500 font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                                            02
                                        </span>
                                        <h4 className="text-sm font-bold text-orange-500">
                                            Why it Works
                                        </h4>
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed pl-9">
                                        {phase.whyItWorks}
                                    </p>
                                </div>

                                {/* 03 Estimated Cost / Time */}
                                <div className="relative z-10 bg-slate-50/80 rounded-2xl p-4 border border-gray-100 flex flex-col gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-white border border-orange-200 text-orange-500 font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                                            03
                                        </span>
                                        <h4 className="text-sm font-bold text-orange-500">
                                            Estimated Cost/ Time
                                        </h4>
                                    </div>
                                    <p className="text-xs text-gray-600 font-medium leading-relaxed pl-9">
                                        {phase.costOrTime}
                                    </p>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

