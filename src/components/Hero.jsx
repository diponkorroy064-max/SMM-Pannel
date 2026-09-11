'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Button from './shared/Button';
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaSpotify,
    FaTelegramPlane,
    FaTiktok
} from 'react-icons/fa';


export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const socialLinks = [
        { name: 'Facebook', icon: <FaFacebookF />, href: 'https://facebook.com', bg: 'bg-[#1877F2]' },
        { name: 'Instagram', icon: <FaInstagram />, href: 'https://instagram.com', bg: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]' },
        { name: 'LinkedIn', icon: <FaLinkedinIn />, href: 'https://linkedin.com', bg: 'bg-[#0A66C2]' },
        { name: 'Spotify', icon: <FaSpotify />, href: 'https://spotify.com', bg: 'bg-[#1DB954]' },
        { name: 'Telegram', icon: <FaTelegramPlane />, href: 'https://telegram.org', bg: 'bg-[#26A5E4]' },
        { name: 'TikTok', icon: <FaTiktok />, href: 'https://tiktok.com', bg: 'bg-black' },
    ];

    
    return (
        <section className="relative w-full min-h-screen overflow-hidden">
            <div className="max-w-[1920px] mx-auto px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left Content */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full lg:w-1/2 flex flex-col items-start gap-5"
                >
                    {/* Rating Badge */}
                    <motion.div variants={itemVariants} className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-orange-100 shadow-sm">
                        <span className="text-emerald-500 text-sm">★</span>
                        <div className="flex text-orange-400 text-xs gap-0.5">
                            ★★★★★
                        </div>
                        <span className="text-xs font-semibold text-gray-700">Excellent 4.8 out of 5</span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1 variants={itemVariants} className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        <span className="text-orange-500 block mb-2">Best SMM Panel</span>
                        in Bangladesh – <span className="text-gray-900"><span className="text-orange-500">Fast</span>, <span className="text-orange-500">Safe</span> & Growth in Social Media.</span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p variants={itemVariants} className="text-[#5A5A5A] text-sm md:text-base leading-relaxed max-w-xl">
                        SMM is Bangladesh&apos;s most reliable & cheap SMM panel for real social media
                        growth. We built this platform for Bangladeshi businesses, creators, and agencies.
                        You get fast delivery, safe methods, and followers that actually stay. No fake bots.
                        No account risks. Just real results. Most panels chase big numbers. We focus on
                        keeping those numbers. You get retention guarantees, delivery control, and long-term credibility.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
                        <Button variant="outline">View Services</Button>
                        <Button variant="primary">Create an Account</Button>
                    </motion.div>
                </motion.div>

                {/* Right Graphic Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="w-full lg:w-1/2 flex items-center justify-center">
                    {/* Main Image Container */}
                    <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
                        <Image
                            src="/images/hero.png"
                            alt="SMM Panel Graphic"
                            fill
                            className="object-contain"
                            priority
                        />

                        {/* Social Icons Floated Relative to Main Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-transparent backdrop-blur-md px-3 py-2 rounded-2xl shadow-xl border border-white/60"
                        >
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    whileHover={{ scale: 1.15, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`w-9 h-9 rounded-xl ${social.bg} text-white flex items-center justify-center text-sm shadow-sm transition-transform`}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
