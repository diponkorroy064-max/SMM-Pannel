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

const paymentMethods = [
    { id: 'paypal', name: 'PayPal', icon: <FaPaypal className="text-[#003087] text-2xl" /> },
    { id: 'gpay', name: 'Google Pay', icon: <FaGooglePay className="text-[#4285F4] text-3xl" /> },
    { id: 'sepa', name: 'SEPA', icon: <SiSepa className="text-[#003399] text-2xl" /> },
    { id: 'visa', name: 'Visa', icon: <FaCcVisa className="text-[#1A1F71] text-3xl" /> },
    { id: 'mastercard', name: 'Mastercard', icon: <FaCcMastercard className="text-[#EB001B] text-3xl" /> },
    { id: 'crypto', name: 'Crypto', icon: <SiBinance className="text-[#F0B90B] text-2xl" /> },
    { id: 'applepay', name: 'Apple Pay', icon: <FaApplePay className="text-black text-3xl" /> },
];

const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, staggerChildren: 0.12 },
    },
};

const badgeVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const logoBadgeVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 240,
            damping: 18,
            delay: 0.2 + i * 0.08,
        },
    }),
};


export default function PaymentMethods() {
    return (
        <section className="relative w-full py-10 px-4 sm:px-6 bg-white overflow-hidden flex flex-col items-center justify-between min-h-175 select-none">

            {/* 1. Header Section */}
            <motion.div
                variants={headerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-col items-center text-center z-20 max-w-3xl mx-auto">
                {/* Badge Indicator with Line */}
                <motion.div variants={badgeVariants} className="inline-flex flex-col items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                        Payment Methods
                    </span>
                    <div className="flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                        <span className="w-8 h-0.5 bg-orange-500" />
                    </div>
                </motion.div>

                {/* Heading */}
                <motion.h2
                    variants={badgeVariants}
                    className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4"
                >
                    Multiple Payment <span className="text-orange-500">Methods</span>
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    variants={badgeVariants}
                    className="text-slate-500 text-xs sm:text-sm max-w-7xl leading-relaxed"
                >
                    We accept Visa, Mastercard, American Express, Bkash, Nagad, Rocket, and more, so you are never stuck at checkout. Deposits are instant, and you can start with as little as $1, which means there is no reason to wait before placing your first order.
                </motion.p>
            </motion.div>

            {/* 2. World Map & Arc Container */}
            <div className="relative w-full max-w-5xl h-85 sm:h-100 my-6 flex items-end justify-center z-10">

                {/* Faint Orange World Map */}
                <div className="absolute inset-0 opacity-40 pointer-events-none flex items-center justify-center">
                    <Image
                        src="/images/world-map.png"
                        alt="World Map Background"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Outer Semi-Circle Arc Highlight Fill */}
                <div className="absolute bottom-0 w-85 h-42.5 sm:w-145 sm:h-72.5 md:w-180 md:h-90 rounded-t-full bg-linear-to-t from-orange-500/10 via-orange-300/5 to-transparent border-t border-orange-200/80 pointer-events-none" />

                {/* Inner Semi-Circle Arc Border Line */}
                <div className="absolute bottom-0 w-60 h-30 sm:w-105 sm:h-52.5 md:w-130 md:h-65 rounded-t-full border-t border-orange-200/50 pointer-events-none" />

                {/* Desktop Radial Arc Alignment */}
                <div className="hidden sm:block absolute bottom-0 w-[720px] h-[360px]">
                    {paymentMethods.map((method, index) => {
                        // Precise positioning along 180° semi-circle
                        const total = paymentMethods.length;
                        const angle = 180 - (index * 180) / (total - 1); // 180 deg to 0 deg
                        const radius = 300; // Radius matching outer arc
                        const angleInRad = (angle * Math.PI) / 180;

                        // X and Y offsets from bottom-center anchor
                        const x = radius * Math.cos(angleInRad);
                        const y = -radius * Math.sin(angleInRad);

                        return (
                            <motion.div
                                key={method.id}
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={logoBadgeVariants}
                                whileHover={{ scale: 1.18, y: y - 6 }}
                                style={{
                                    left: `calc(50% + ${x}px - 28px)`,
                                    top: `calc(100% + ${y}px - 28px)`,
                                }}
                                className="absolute w-14 h-14 rounded-full bg-white border border-slate-100 shadow-[0_10px_25px_rgba(0,0,0,0.08)] flex items-center justify-center cursor-pointer transition-shadow hover:shadow-[0_15px_30px_rgba(255,122,0,0.2)]"
                            >
                                {method.icon}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile Responsive Grid Fallback */}
                <div className="flex sm:hidden flex-wrap items-center justify-center gap-3 z-20 pb-4">
                    {paymentMethods.map((method, index) => (
                        <motion.div
                            key={method.id}
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={logoBadgeVariants}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-md flex items-center justify-center cursor-pointer"
                        >
                            {method.icon}
                        </motion.div>
                    ))}
                </div>

            </div>

            {/* 3. Watermark Text at Bottom */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full text-center pointer-events-none select-none z-0 mt-auto"
            >
                <span
                    className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-wider block whitespace-nowrap"
                    style={{
                        color: 'rgba(255, 122, 0, 0.07)',
                        fontFamily: 'system-ui, -apple-system, sans-serif'
                    }}
                >
                    MULTIPLE PAYMENTS
                </span>
            </motion.div>

        </section>
    );
}
