'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const faqData = [
    {
        id: 'faq-1',
        question: 'Is buying followers legal in Bangladesh?',
        answer:
            "Yes, buying followers or likes is not illegal in Bangladesh. It's considered a marketing strategy to improve social proof. Just make sure you don't violate any platform rules, and your account stays safe.",
    },
    {
        id: 'faq-2',
        question: 'What if service is not delivered?',
        answer:
            'If your order is not delivered within the specified timeframe, our automated system will refund the amount directly to your account balance.',
    },
    {
        id: 'faq-3',
        question: 'How long does delivery take?',
        answer:
            'Most orders start instantly or within a few minutes. Complete delivery duration depends on the quantity and delivery speed chosen.',
    },
    {
        id: 'faq-4',
        question: 'Is Drip feed safer?',
        answer:
            'Yes, Drip feed allows you to build engagement gradually over time instead of receiving all at once, making the growth appear 100% natural to social algorithms.',
    },
    {
        id: 'faq-5',
        question: 'Can I order daily?',
        answer:
            'Yes, you can place as many orders as you like daily. We recommend spacing out orders for maximum organic stability.',
    },
    {
        id: 'faq-6',
        question: 'Can agencies resell services?',
        answer:
            'Absolutely! We offer API support and special reseller pricing so digital agencies can integrate and resell our services seamlessly.',
    },
    {
        id: 'faq-7',
        question: 'Will engagement drop?',
        answer:
            'We provide high-retention services to ensure minimal drop rates. Many of our premium services include a refill guarantee period.',
    },
    {
        id: 'faq-8',
        question: 'Which platform is best for business in BD?',
        answer:
            'Facebook and Instagram remain the top platforms for business conversions in Bangladesh, while YouTube and TikTok excel for rapid brand awareness.',
    },
];

// Split the FAQ items into two balanced columns for large screens
const leftColFaqs = faqData.slice(0, 4);
const rightColFaqs = faqData.slice(4, 8);

// Animation Variants
const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, staggerChildren: 0.15 },
    },
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function FAQ() {
    const [openId, setOpenId] = useState('faq-1');

    const toggleFaq = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    const renderFaqItem = (faq) => {
        const isOpen = openId === faq.id;

        return (
            <motion.div
                key={faq.id}
                variants={itemVariants}
                className="w-full"
            >
                <div
                    onClick={() => toggleFaq(faq.id)}
                    className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative overflow-hidden ${isOpen
                            ? 'bg-gradient-to-r from-orange-500 to-amber-600 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                            : 'bg-slate-50/90 hover:bg-slate-100 border-orange-200/60 hover:border-orange-300 text-gray-800'
                        }`}
                >
                    {/* Question Title Header */}
                    <div className="flex items-center justify-between gap-4">
                        <h3 className={`text-sm md:text-base font-bold transition-colors ${isOpen ? 'text-white' : 'text-gray-900'}`}>
                            {faq.question}
                        </h3>
                        <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className={`text-xs shrink-0 ${isOpen ? 'text-white' : 'text-gray-600'}`}
                        >
                            <FaChevronDown />
                        </motion.span>
                    </div>

                    {/* Animated Answer Section */}
                    <AnimatePresence initial={false}>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                            >
                                <p className="text-xs md:text-sm text-orange-50/90 mt-3 pt-3 border-t border-orange-400/50 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        );
    };

    return (
        <section className="w-full py-20 px-6 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col items-center">

                {/* Animated Header */}
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    {/* Badge */}
                    <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest bg-orange-100/60 px-3 py-1 rounded-full border border-orange-200/60 mb-3">
                        FAQ
                    </span>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Frequently Asked <span className="text-orange-500">Questions</span>
                    </h2>

                    {/* Subtitle */}
                    <p className="text-gray-500 text-xs md:text-sm max-w-xl leading-relaxed">
                        Find clear and simple explanations to the most common questions about our services, payments, orders, and account management.
                    </p>
                </motion.div>

                {/* 2-Column Responsive Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start"
                >
                    {/* Left Column */}
                    <div className="flex flex-col gap-4 w-full">
                        {leftColFaqs.map(renderFaqItem)}
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col gap-4 w-full">
                        {rightColFaqs.map(renderFaqItem)}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
