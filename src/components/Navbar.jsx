import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Heart, User, Bell, ChevronDown, Menu as MenuIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showCategoryMenu, setShowCategoryMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const categories = [
        'Smartphones', 'Laptops', 'Headphones', 'Tablets',
        'Smart Watches', 'Gaming', 'Cameras', 'Accessories'
    ];

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-4">
                {/* Top Navbar */}
                <div className="flex items-center justify-between gap-4">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2"
                    >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-400 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
                            E
                        </div>
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
                            ElectShop
                        </span>
                    </motion.div>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-2xl">
                        <div className="relative w-full group">
                            <input
                                type="text"
                                placeholder="Search premium electronics..."
                                className="w-full bg-slate-100 hover:bg-slate-200 focus:bg-white border-none rounded-full py-2.5 px-6 pl-12 transition-all outline-none focus:ring-2 focus:ring-blue-500/20"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
                            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-5 py-1.5 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-2">
                        {[
                            { icon: Bell, label: 'Notifications', count: 3 },
                            { icon: Heart, label: 'Wishlist', count: 0 },
                            { icon: User, label: 'Account', count: null },
                            { icon: ShoppingCart, label: 'Cart', count: 2 },
                        ].map((item, idx) => (
                            <motion.button
                                key={idx}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2.5 rounded-full hover:bg-slate-100 text-slate-600 relative group"
                            >
                                <item.icon className="w-5 h-5 group-hover:text-blue-600 transition-colors" />
                                {item.count !== null && item.count > 0 && (
                                    <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white">
                                        {item.count}
                                    </span>
                                )}
                            </motion.button>
                        ))}
                        <button className="md:hidden p-2.5 rounded-full hover:bg-slate-100 text-slate-600">
                            <MenuIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Bottom Nav / Categories */}
                <div className="hidden md:flex items-center justify-between mt-4">
                    <div className="relative">
                        <button
                            onMouseEnter={() => setShowCategoryMenu(true)}
                            onMouseLeave={() => setShowCategoryMenu(false)}
                            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all group"
                        >
                            <MenuIcon className="w-4 h-4" />
                            Browse All Categories
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showCategoryMenu ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {showCategoryMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    onMouseEnter={() => setShowCategoryMenu(true)}
                                    onMouseLeave={() => setShowCategoryMenu(false)}
                                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50 p-2"
                                >
                                    {categories.map((cat, i) => (
                                        <button key={i} className="w-full text-left px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors flex items-center justify-between group">
                                            {cat}
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <nav className="flex items-center gap-8">
                        {['Home', 'New Arrivals', 'Best Sellers', 'Today\'s Deals', 'Support'].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors relative group py-2"
                            >
                                {link}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                        <span>Need help?</span>
                        <a href="tel:+12345678" className="text-blue-600 font-bold hover:underline">+1 (234) 567-890</a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
