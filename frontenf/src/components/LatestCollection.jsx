import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const {products}=useContext(ShopContext);
    const [latestProducts,setLatestProducts]=useState([]);

    useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[products])


  return (

    <div className='my-10 relative overflow-hidden'>
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-linear-to-br from-pink-100 to-purple-100 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-linear-to-br from-yellow-100 to-pink-100 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

        <div className='relative text-center py-8 text-3xl'>
            {/* Animated accent line above title */}
            <div className="flex justify-center mb-6">
                <div className="flex gap-2 items-center">
                    <span className="w-8 h-0.5 bg-linear-to-r from-transparent via-pink-400 to-transparent animate-pulse"></span>
                    <span className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"></span>
                    <span className="w-16 h-0.5 bg-linear-to-r from-pink-400 via-purple-400 to-pink-400 animate-shimmer"></span>
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce animation-delay-300"></span>
                    <span className="w-8 h-0.5 bg-linear-to-r from-transparent via-purple-400 to-transparent animate-pulse"></span>
                </div>
            </div>

            <div className="transform transition-all duration-500 hover:scale-105">
                <Title text1={'LATEST'} text2={'COLLECTION'}></Title>
            </div>
            
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 mt-6 leading-relaxed relative'>
                <span className="absolute -left-4 top-0 text-6xl text-pink-200 opacity-30 font-serif">"</span>
                <span className="relative z-10">
                    Discover our handpicked selection of the finest products, curated with passion and care. 
                    Each piece tells a story of craftsmanship, quality, and timeless elegance that you'll cherish forever.
                </span>
                <span className="absolute -right-4 bottom-0 text-6xl text-purple-200 opacity-30 font-serif">"</span>
            </p>

            {/* Decorative divider */}
            <div className="flex justify-center items-center gap-3 mt-8 mb-4">
                <div className="w-12 h-px bg-linear-to-r from-transparent to-pink-300"></div>
                <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                </div>
                <div className="w-12 h-px bg-linear-to-l from-transparent to-purple-300"></div>
            </div>
        </div>

         {/* ProductItems */}
        <div className='relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 px-4 sm:px-6 lg:px-8'>
            {
                latestProducts.map((item,index)=>(
                    <div 
                        key={index} 
                        className="group relative transform transition-all duration-500 hover:-translate-y-2"
                        style={{
                            animationDelay: `${index * 100}ms`,
                            animation: 'fadeInUp 0.6s ease-out forwards',
                            opacity: 0
                        }}
                    >
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-linear-to-r from-pink-400 via-purple-400 to-pink-400 rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10"></div>
                        
                        {/* Floating badge for first 3 items */}
                        {index < 3 && (
                            <div className="absolute -top-2 -right-2 z-10">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-linear-to-r from-pink-500 to-purple-500 rounded-full animate-ping opacity-75"></div>
                                    <div className="relative bg-linear-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                        NEW
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        <ProductItem 
                            id={item._id} 
                            image={item.image} 
                            name={item.name} 
                            price={item.price}
                        />
                    </div>
                ))
            }
        </div>

        {/* Decorative bottom accent */}
        <div className="flex justify-center mt-12">
            <div className="flex items-center gap-2">
                <div className="w-20 h-px bg-linear-to-r from-transparent via-pink-300 to-transparent"></div>
                <div className="w-3 h-3 rounded-full bg-linear-to-r from-pink-400 to-purple-400 animate-pulse"></div>
                <div className="w-20 h-px bg-linear-to-r from-transparent via-purple-300 to-transparent"></div>
            </div>
        </div>

        <style jsx>{`
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes shimmer {
                0% {
                    background-position: -100% 0;
                }
                100% {
                    background-position: 200% 0;
                }
            }

            .animate-shimmer {
                background-size: 200% 100%;
                animation: shimmer 3s infinite;
            }

            .animation-delay-300 {
                animation-delay: 0.3s;
            }

            @keyframes bounce {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-10px);
                }
            }
        `}</style>
    </div>
  )
}

export default LatestCollection