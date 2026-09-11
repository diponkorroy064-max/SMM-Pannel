'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './shared/Button';
import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaTiktok,
    FaLinkedin,
    FaTelegram,
    FaDiscord,
    FaSpotify,
    FaSoundcloud,
    FaSnapchat,
    FaGlobe,
} from 'react-icons/fa';

const platforms = [
    { id: 'facebook', name: 'Facebook', icon: <FaFacebook className="text-blue-600" /> },
    { id: 'instagram', name: 'Instagram', icon: <FaInstagram className="text-pink-500" /> },
    { id: 'twitter', name: 'X (Twitter)', icon: <FaTwitter className="text-sky-500" /> },
    { id: 'youtube', name: 'YouTube', icon: <FaYoutube className="text-red-600" /> },
    { id: 'tiktok', name: 'TikTok', icon: <FaTiktok className="text-black" /> },
    { id: 'linkedin', name: 'LinkedIn', icon: <FaLinkedin className="text-blue-700" /> },
    { id: 'telegram', name: 'Telegram', icon: <FaTelegram className="text-sky-400" /> },
    { id: 'discord', name: 'Discord', icon: <FaDiscord className="text-indigo-500" /> },
    { id: 'spotify', name: 'Spotify', icon: <FaSpotify className="text-emerald-500" /> },
    { id: 'soundcloud', name: 'SoundCloud', icon: <FaSoundcloud className="text-orange-500" /> },
    { id: 'snapchat', name: 'Snapchat', icon: <FaSnapchat className="text-yellow-500" /> },
    { id: 'website', name: 'Website Traffic', icon: <FaGlobe className="text-orange-400" /> },
];

const serviceDetails = {
    facebook: {
        title: 'Facebook Marketing Services',
        description:
            'Boost your brand visibility, connect with your ideal audience, and drive more traffic, engagement, and sales through strategic Facebook marketing campaigns.',
        image: '/services/facebook-service.png',
        list: [
            { id: '01', title: 'Facebook Post Likes-', text: 'Boost post engagement and credibility with real likes.' },
            { id: '02', title: 'Facebook Likes-', text: 'Grow your page popularity with high-quality likes.' },
            { id: '03', title: 'Facebook Comments-', text: 'Increase interaction with engaging comments.' },
            { id: '04', title: 'Facebook Shares-', text: 'Expand your reach with powerful shares.' },
            { id: '05', title: 'Facebook Video Views-', text: 'Get more visibility with high-retention video views.' },
            { id: '06', title: 'Facebook Reactions-', text: 'Make your posts more engaging with diverse reactions.' },
        ],
        buttonText: 'View Facebook Services',
    },
};

// Animation Variants
const headerContainerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            staggerChildren: 0.15,
        },
    },
};

const headerItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.2,
        },
    },
};

const tabItemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3 } },
};

const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const listItemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function Services() {
    const [activeTab, setActiveTab] = useState('facebook');

    const activeContent = serviceDetails[activeTab] || serviceDetails['facebook'];

    return (
        <section className="w-full py-16 px-6 bg-slate-50/30 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Animated Header Group */}
                <motion.div
                    variants={headerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center"
                >
                    {/* Top Badge */}
                    <motion.span
                        variants={headerItemVariants}
                        className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3"
                    >
                        our services
                    </motion.span>

                    {/* Section Heading */}
                    <motion.h2
                        variants={headerItemVariants}
                        className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3"
                    >
                        Powerful <span className="text-orange-500">SMM Services</span> for Fast Growth
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        variants={headerItemVariants}
                        className="text-gray-500 text-sm md:text-base max-w-2xl mb-10 leading-relaxed"
                    >
                        Explore our comprehensive range of social media marketing services designed to help you grow your presence across all major platforms. From Facebook to TikTok, we've got you covered.
                    </motion.p>
                </motion.div>

                {/* Platform Tabs Grid */}
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-10"
                >
                    {platforms.map((platform) => {
                        const isActive = activeTab === platform.id;
                        return (
                            <motion.button
                                key={platform.id}
                                variants={tabItemVariants}
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => setActiveTab(platform.id)}
                                className={`relative flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 border cursor-pointer ${isActive
                                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white border-amber-500 shadow-md shadow-orange-500/20'
                                        : 'bg-white/80 hover:bg-white text-gray-700 border-orange-100/80 hover:border-orange-300'
                                    }`}
                            >
                                <span className={`text-base ${isActive ? 'text-white' : ''}`}>
                                    {platform.icon}
                                </span>
                                <span>{platform.name}</span>
                            </motion.button>
                        );
                    })}
                </motion.div>

                {/* Dynamic Card Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="w-full bg-white rounded-3xl p-6 md:p-10 border border-orange-200/80 shadow-xl shadow-orange-500/5"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.35, ease: 'easeInOut' }}
                            className="flex flex-col lg:flex-row items-center gap-10"
                        >
                            {/* Card Left Image with Subtle Scale Animation */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                                className="w-full lg:w-1/2 aspect-[4/3] relative rounded-2xl overflow-hidden bg-gradient-to-b from-amber-50 via-orange-50 to-orange-100/60 flex items-center justify-center"
                            >
                                <Image
                                    src={activeContent.image}
                                    alt={activeContent.title}
                                    fill
                                    className="object-contain p-6"
                                />
                            </motion.div>

                            {/* Card Right Details */}
                            <div className="w-full lg:w-1/2 flex flex-col items-start gap-5">
                                <motion.h3
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="text-2xl md:text-3xl font-extrabold text-orange-500"
                                >
                                    {activeContent.title}
                                </motion.h3>

                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.05 }}
                                    className="text-gray-600 text-xs md:text-sm leading-relaxed"
                                >
                                    {activeContent.description}
                                </motion.p>

                                {/* Staggered Animated Feature List */}
                                <motion.div
                                    variants={listContainerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="w-full flex flex-col gap-3 my-2"
                                >
                                    {activeContent.list.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            variants={listItemVariants}
                                            className="flex items-start gap-3"
                                        >
                                            <motion.span
                                                whileHover={{ rotate: 12, scale: 1.1 }}
                                                className="w-6 h-6 rounded-md bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
                                            >
                                                {item.id}
                                            </motion.span>
                                            <p className="text-xs md:text-sm text-gray-700">
                                                <strong className="text-orange-500 font-semibold">{item.title}</strong>{' '}
                                                {item.text}
                                            </p>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* Animated Action Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.2 }}
                                >
                                    <Button variant="primary" className="mt-2">
                                        {activeContent.buttonText}
                                    </Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

            </div>
        </section>
    );
}

