'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Refund Policy', href: '/refund-policy' },
];

const servicePages = [
    { name: 'Facebook SMM Panel', href: '/services/facebook' },
    { name: 'Instagram SMM Panel', href: '/services/instagram' },
    { name: 'YouTube SMM Panel', href: '/services/youtube' },
    { name: 'TikTok SMM Panel', href: '/services/tiktok' },
    { name: 'Telegram SMM Panel', href: '/services/telegram' },
    { name: 'X-Twitter SMM Panel', href: '/services/twitter' },
];

const socialLinks = [
    { icon: <FaFacebookF />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube' },
    { icon: <FaXTwitter />, href: 'https://twitter.com', label: 'X (Twitter)' },
    { icon: <FaLinkedinIn />, href: 'https://linkedin.com', label: 'LinkedIn' },
];

// Animation Variants
const footerContainerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            staggerChildren: 0.1,
        },
    },
};

const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};


export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full">
            <motion.div
                variants={footerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="max-w-7xl mx-auto rounded-t-3xl bg-gradient-to-b from-[#b84300] via-[#8f3200] to-[#5c1f00] text-white relative overflow-hidden pt-12 pb-6 px-6 sm:px-10 lg:px-12 shadow-2xl"
            >
                {/* Repeating Geometric Triangle Pattern Background Overlay */}
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M30 0L60 60H0Z'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: '40px 40px',
                    }}
                />

                {/* Top 4-Column Grid */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12">

                    {/* Column 1: Brand & About (Span 4 cols) */}
                    <motion.div variants={columnVariants} className="lg:col-span-4 flex flex-col items-start gap-5">
                        {/* Logo Box */}
                        <div className="bg-white rounded-xl px-8 py-2.5 shadow-md flex items-center justify-center">
                            <span className="text-orange-600 font-extrabold text-xl tracking-wider uppercase">
                                LOGO
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-orange-100/90 text-xs sm:text-sm leading-relaxed max-w-sm">
                            SMM is Bangladesh&apos;s most trusted SMM panel. We offer fast, affordable social media growth services for every platform, with full support for local payments like bKash and Nagad.
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex items-center gap-2.5 pt-1">
                            {socialLinks.map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-9 h-9 rounded-lg bg-orange-950/40 border border-orange-400/30 flex items-center justify-center text-orange-200 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all duration-200 text-sm shadow-sm"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 2: Quick Links (Span 3 cols) */}
                    <motion.div variants={columnVariants} className="lg:col-span-3 flex flex-col items-start gap-3">
                        <h3 className="text-base font-bold text-white mb-1">
                            Quick Links
                        </h3>
                        <ul className="flex flex-col gap-2">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={link.href}
                                        className="text-xs sm:text-sm text-orange-100/80 hover:text-white transition-colors duration-200 inline-block py-0.5"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Column 3: Services Pages (Span 2 cols) */}
                    <motion.div variants={columnVariants} className="lg:col-span-2 flex flex-col items-start gap-3">
                        <h3 className="text-base font-bold text-white mb-1">
                            Services Pages
                        </h3>
                        <ul className="flex flex-col gap-2">
                            {servicePages.map((service, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={service.href}
                                        className="text-xs sm:text-sm text-orange-100/80 hover:text-white transition-colors duration-200 inline-block py-0.5"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Column 4: Contact Info (Span 3 cols) */}
                    <motion.div variants={columnVariants} className="lg:col-span-3 flex flex-col items-start gap-3">
                        <h3 className="text-base font-bold text-white mb-1">
                            Contact Info
                        </h3>
                        <div className="flex flex-col gap-3 w-full">

                            {/* Email Badge */}
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-md bg-orange-950/50 border border-orange-400/30 flex items-center justify-center text-orange-300 shrink-0 text-xs">
                                    <FaEnvelope />
                                </div>
                                <a
                                    href="mailto:info@smmsun.com"
                                    className="text-xs sm:text-sm text-orange-100/90 hover:text-white transition-colors"
                                >
                                    info@smmsun.com
                                </a>
                            </div>

                            {/* Phone Badge */}
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-md bg-orange-950/50 border border-orange-400/30 flex items-center justify-center text-orange-300 shrink-0 text-xs">
                                    <FaPhoneAlt />
                                </div>
                                <a
                                    href="tel:+1833252278"
                                    className="text-xs sm:text-sm text-orange-100/90 hover:text-white transition-colors"
                                >
                                    +1 833 252 278
                                </a>
                            </div>

                            {/* Location Badge */}
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-md bg-orange-950/50 border border-orange-400/30 flex items-center justify-center text-orange-300 shrink-0 text-xs mt-0.5">
                                    <FaMapMarkerAlt />
                                </div>
                                <div className="text-xs sm:text-sm text-orange-100/90 leading-tight">
                                    <p className="font-medium">Serving all of Bangladesh</p>
                                    <p className="text-orange-200/70 text-[11px] mt-0.5">Support: 24/7</p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                </div>

                {/* Bottom Dark Copyright Bar */}
                <div className="relative z-10 w-full rounded-2xl bg-black/40 border border-orange-950/50 py-4 px-6 text-center backdrop-blur-sm">
                    <p className="text-[11px] sm:text-xs text-orange-100/70 leading-relaxed">
                        © {currentYear} SMM Limited. All Rights Reserved. | Operated under the Bangladesh ICT framework.
                    </p>
                </div>

            </motion.div>
        </footer>
    );
}

