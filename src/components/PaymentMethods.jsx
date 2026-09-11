'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
    FaCcVisa,
    FaCcMastercard,
    FaPaypal,
    FaApplePay,
    FaGooglePay,
} from 'react-icons/fa';
import { SiBinance, SiSepa } from 'react-icons/si';

// Payment gateways data with positions along the arc
const paymentMethods = [
    { id: 'paypal', name: 'PayPal', icon: <FaPaypal className="text-[#003087] text-xl" /> },
    { id: 'gpay', name: 'Google Pay', icon: <FaGooglePay className="text-[#4285F4] text-2xl" /> },
    { id: 'sepa', name: 'SEPA', icon: <SiSepa className="text-[#003399] text-xl" /> },
    { id: 'visa', name: 'Visa', icon: <FaCcVisa className="text-[#1A1F71] text-2xl" /> },
    { id: 'mastercard', name: 'Mastercard', icon: <FaCcMastercard className="text-[#EB001B] text-2xl" /> },
    { id: 'crypto', name: 'Crypto', icon: <SiBinance className="text-[#F0B90B] text-xl" /> },
    { id: 'applepay', name: 'Apple Pay', icon: <FaApplePay className="text-black text-2xl" /> },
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

const badgeVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const arcContainerVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.7, ease: 'easeOut' },
    },
};

const logoBadgeVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay: 0.3 + i * 0.1,
        },
    }),
};

export default function PaymentMethods() {
    return (
        <section className="relative w-full py-20 px-6 bg-white overflow-hidden flex flex-col items-center justify-between min-h-[650px]">

            {/* 1. Header Content */}
            <motion.div
                variants={headerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-col items-center text-center z-10 max-w-3xl mx-auto"
            >
                {/* Badge */}
                <motion.span
                    variants={badgeVariants}
                    className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3"
                >
                    Payment Methods
                </motion.span>

                {/* Heading */}
                <motion.h2
                    variants={badgeVariants}
                    className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
                >
                    Multiple Payment <span className="text-orange-500">Methods</span>
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    variants={badgeVariants}
                    className="text-gray-500 text-xs md:text-sm max-w-2xl leading-relaxed"
                >
                    We accept Visa, Mastercard, American Express, Bkash, Nagad, Rocket, and more, so you are never stuck at checkout. Deposits are instant, and you can start with as little as $1, which means there is no reason to wait before placing your first order.
                </motion.p>
            </motion.div>

            {/* 2. World Map & Arc Payment Badges Container */}
            <motion.div
                variants={arcContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative w-full max-w-4xl h-72 md:h-96 my-8 flex items-center justify-center"
            >
                {/* Faint Orange World Map Overlay */}
                <div className="absolute inset-0 opacity-25 pointer-events-none flex items-center justify-center">
                    <Image
                        src="/images/world-map.png" // Replace with your exported world map PNG from Figma
                        alt="World Map Background"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Concentric Semi-Circle Arcs */}
                <div className="absolute bottom-0 w-[300px] h-[150px] sm:w-[480px] sm:h-[240px] md:w-[640px] md:h-[320px] rounded-t-full border-t-2 border-orange-200/60 pointer-events-none" />
                <div className="absolute bottom-0 w-[220px] h-[110px] sm:w-[360px] sm:h-[180px] md:w-[480px] md:h-[240px] rounded-t-full border-t-2 border-orange-100/80 pointer-events-none" />

                {/* Payment Icons Placed on Arc (Responsive Grid on Mobile, Arc Layout on Desktop) */}
                <div className="hidden md:flex absolute bottom-0 w-[640px] h-[320px] items-center justify-center">
                    {paymentMethods.map((method, index) => {
                        // Calculate semi-circle angle (from 180° to 0°)
                        const angle = 180 - (index * 180) / (paymentMethods.length - 1);
                        const radius = 280; // Distance from bottom-center
                        const x = radius * Math.cos((angle * Math.PI) / 180);
                        const y = -radius * Math.sin((angle * Math.PI) / 180);

                        return (
                            <motion.div
                                key={method.id}
                                custom={index}
                                variants={logoBadgeVariants}
                                whileHover={{ scale: 1.15, y: y - 5 }}
                                style={{
                                    transform: `translate(${x}px, ${y}px)`,
                                }}
                                className="absolute w-14 h-14 rounded-full bg-white shadow-xl shadow-orange-500/10 border border-orange-100 flex items-center justify-center cursor-pointer transition-shadow hover:shadow-2xl"
                            >
                                {method.icon}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Fallback Grid for Mobile Devices */}
                <div className="flex md:hidden flex-wrap items-center justify-center gap-4 z-10 px-4">
                    {paymentMethods.map((method, index) => (
                        <motion.div
                            key={method.id}
                            custom={index}
                            variants={logoBadgeVariants}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-white shadow-md border border-orange-100 flex items-center justify-center cursor-pointer"
                        >
                            {method.icon}
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* 3. Faint Background Watermark Text */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.08, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full text-center pointer-events-none select-none mt-auto"
            >
                <span className="text-4xl sm:text-6xl md:text-8xl font-black tracking-widest text-orange-500 uppercase block whitespace-nowrap">
                    MULTIPLE PAYMENTS
                </span>
            </motion.div>

        </section>
    );
}


