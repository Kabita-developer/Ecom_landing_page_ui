import React from 'react';
import { motion } from 'framer-motion';
import { Truck, RotateCcw, ShieldCheck, Gift, Headphones } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, color }) => (
    <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        className="glassmorphism p-6 rounded-3xl flex items-center gap-5 border border-white/50 premium-shadow group cursor-pointer transition-all duration-300"
    >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg ${color}`}>
            <Icon className="w-7 h-7 text-slate-800" />
        </div>
        <div>
            <h3 className="text-lg font-bold text-slate-900 leading-none mb-1 group-hover:text-blue-600 transition-colors">{title}</h3>
            <p className="text-sm text-slate-500 font-medium">{description}</p>
        </div>
    </motion.div>
);

const FeaturesBar = () => {
    const features = [
        {
            icon: Truck,
            title: 'Free Shipping',
            description: 'For all orders over $1000',
            color: 'bg-blue-100/50 group-hover:bg-blue-200/60'
        },
        {
            icon: RotateCcw,
            title: '30 Days Return',
            description: 'For an exchange product',
            color: 'bg-teal-100/50 group-hover:bg-teal-200/60'
        },
        {
            icon: ShieldCheck,
            title: 'Secure Payment',
            description: 'Payment cards accepted',
            color: 'bg-indigo-100/50 group-hover:bg-indigo-200/60'
        },
        {
            icon: Gift,
            title: 'Special Gifts',
            description: 'Contact us anytime',
            color: 'bg-rose-100/50 group-hover:bg-rose-200/60'
        },
        {
            icon: Headphones,
            title: '24/7 Support',
            description: 'Contact us anytime',
            color: 'bg-amber-100/50 group-hover:bg-amber-200/60'
        }
    ];

    return (
        <section className="py-20 relative overflow-hidden bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesBar;
