import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';

const ProductCard = ({ product }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -10 }}
        className="group relative bg-white rounded-3xl p-4 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 gradient-border"
    >
        {/* Badge */}
        {product.discount && (
            <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg shadow-red-200">
                -{product.discount}%
            </div>
        )}

        {/* Favourite Button */}
        <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm text-slate-400 hover:text-red-500 hover:bg-white transition-all shadow-sm">
            <Heart className="w-4 h-4" />
        </button>

        {/* Image Container */}
        <div className="relative aspect-square mb-4 rounded-2xl overflow-hidden bg-slate-50 group-hover:bg-slate-100 transition-colors duration-500">
            <motion.img
                whileHover={{ scale: 1.1, rotate: 2 }}
                transition={{ duration: 0.6 }}
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
            />

            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white text-blue-600 rounded-full shadow-xl hover:bg-blue-600 hover:text-white transition-all"
                >
                    <Eye className="w-5 h-5" />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white text-blue-600 rounded-full shadow-xl hover:bg-blue-600 hover:text-white transition-all"
                >
                    <ShoppingCart className="w-5 h-5" />
                </motion.button>
            </div>
        </div>

        {/* Info */}
        <div className="px-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
            <h3 className="text-sm font-bold text-slate-800 mb-2 truncate group-hover:text-blue-600 transition-colors">{product.name}</h3>

            <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
                ))}
                <span className="text-[11px] text-slate-400 font-bold ml-1">({product.reviews})</span>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="text-[11px] text-slate-400 line-through leading-none">${product.originalPrice}</span>
                    <span className="text-lg font-black text-blue-600 leading-none mt-1">${product.price}</span>
                </div>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white transition-all"
                >
                    <ShoppingCart className="w-4 h-4" />
                </motion.button>
            </div>
        </div>
    </motion.div>
);

const LatestProducts = () => {
    const products = [
        { id: 1, name: 'Apple iPad Pro 2024 (12.9-inch)', price: '1299.00', originalPrice: '1499.00', rating: 4.9, reviews: '1.2k', discount: 15, image: '/laptop.png', category: 'Apple' },
        { id: 2, name: 'Sony WH-1000XM5 Headphones', price: '348.00', originalPrice: '399.00', rating: 4.8, reviews: '4.5k', discount: 20, image: '/hero-headphones.png', category: 'Sony' },
        { id: 3, name: 'Samsung Galaxy Watch Ultra 47mm', price: '649.00', originalPrice: '749.00', rating: 4.7, reviews: '820', discount: 12, image: '/smart-watch.png', category: 'Samsung' },
        { id: 4, name: 'HP Spectre x360 14-inch Laptop', price: '1399.00', originalPrice: '1599.00', rating: 4.8, reviews: '340', discount: 18, image: '/laptop.png', category: 'HP' },
        { id: 5, name: 'Marshall Stanmore III Speaker', price: '379.00', originalPrice: '449.00', rating: 4.9, reviews: '1.1k', discount: 15, image: '/speaker.png', category: 'Marshall' },
        { id: 6, name: 'Samsung Galaxy S24 Ultra 512GB', price: '1199.00', originalPrice: '1299.00', rating: 4.9, reviews: '2.3k', discount: 10, image: '/smartphone.png', category: 'Samsung' },
        { id: 7, name: 'Canon EOS R5 Mirrorless Camera', price: '3499.00', originalPrice: '3899.00', rating: 4.9, reviews: '450', discount: 10, image: '/laptop.png', category: 'Canon' },
        { id: 8, name: 'Bose QuietComfort Ultra Earbuds', price: '249.00', originalPrice: '299.00', rating: 4.8, reviews: '980', discount: 16, image: '/hero-headphones.png', category: 'Bose' },
    ];

    return (
        <section className="py-20 bg-slate-50/50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-2"
                        >
                            <span className="w-10 h-0.5 bg-blue-600 inline-block"></span>
                            Exclusive Offers
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-black text-slate-900"
                        >
                            Latest Products
                        </motion.h2>
                    </div>

                    <div className="flex items-center gap-8">
                        {['All', 'Phones', 'Laptops', 'Audio', 'Watches'].map((tab, i) => (
                            <button key={tab} className={`text-sm font-bold transition-all relative group pb-2 ${i === 0 ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>
                                {tab}
                                <span className={`absolute -bottom-0 left-0 h-0.5 bg-blue-600 transition-all ${i === 0 ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white px-12 py-4 rounded-2xl font-bold text-slate-900 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all"
                    >
                        View All Products
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default LatestProducts;
