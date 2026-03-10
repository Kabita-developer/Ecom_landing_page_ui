import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Headphones, Watch, Gamepad, Speaker, Printer, Monitor, ArrowRight } from 'lucide-react';

const CategoryCard = ({ icon: Icon, title, items, color, gradient }) => (
    <motion.div
        whileHover={{ y: -10, rotate: 2 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className={`group relative h-64 rounded-[40px] overflow-hidden p-8 flex flex-col justify-between cursor-pointer border border-white/50 premium-shadow ${gradient}`}
    >
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${color}`}>
            <Icon className="w-7 h-7" />
        </div>

        <div>
            <h3 className="text-xl font-black text-slate-800 mb-1 group-hover:text-blue-700 transition-colors uppercase tracking-tight">{title}</h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{items} Items</p>

            <div className="mt-4 flex items-center gap-2 text-slate-800 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <span className="text-xs font-black uppercase tracking-tighter">View Collection</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
        </div>

        <div className="absolute -right-4 -bottom-4 w-28 h-28 opacity-10 group-hover:opacity-20 transition-opacity">
            <Icon className="w-full h-full rotate-[-20deg]" />
        </div>
    </motion.div>
);

const ShopByCategory = () => {
    const categories = [
        { icon: Smartphone, title: 'Smartphones', items: '124', color: 'bg-blue-600', gradient: 'bg-blue-50/50 hover:bg-blue-100/60' },
        { icon: Headphones, title: 'Headphones', items: '82', color: 'bg-teal-600', gradient: 'bg-teal-50/50 hover:bg-teal-100/60' },
        { icon: Watch, title: 'Smart Watch', items: '45', color: 'bg-indigo-600', gradient: 'bg-indigo-50/50 hover:bg-indigo-100/60' },
        { icon: Gamepad, title: 'Gaming', items: '56', color: 'bg-rose-600', gradient: 'bg-rose-50/50 hover:bg-rose-100/60' },
        { icon: Speaker, title: 'Speakers', items: '34', color: 'bg-amber-600', gradient: 'bg-amber-50/50 hover:bg-amber-100/60' },
        { icon: Printer, title: 'Printers', items: '18', color: 'bg-emerald-600', gradient: 'bg-emerald-50/50 hover:bg-emerald-100/60' },
        { icon: Monitor, title: 'TV & Displays', items: '29', color: 'bg-violet-600', gradient: 'bg-violet-50/50 hover:bg-violet-100/60' },
        { icon: ArrowRight, title: 'More', items: '200+', color: 'bg-slate-900', gradient: 'bg-slate-100 hover:bg-slate-200' },
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-2">
                            <span className="w-10 h-[2px] bg-blue-600"></span>
                            Browse Dept.
                        </div>
                        <h2 className="text-4xl font-black text-slate-900">Shop By Category</h2>
                    </div>
                    <button className="text-sm font-black text-blue-600 hover:underline uppercase tracking-tighter flex items-center gap-1 group">
                        Visit Department Store
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {categories.map((cat, idx) => (
                        <CategoryCard key={idx} {...cat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByCategory;
