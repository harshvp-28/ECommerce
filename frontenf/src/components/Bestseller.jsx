import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const Bestseller = () => {
    const {products} = useContext(ShopContext)
    const [bestSeller,setBestSeller]=useState([])

    useEffect(()=>{
        const bestProduct=products.filter((item)=>(item.bestseller));
        setBestSeller(bestProduct.slice(0,5))
    },[products])
  return (
    <div className='my-10 relative overflow-hidden'>
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 opacity-60"></div>
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full filter blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-gradient-to-br from-amber-200 to-red-200 rounded-full filter blur-3xl opacity-30 animate-pulse-slow animation-delay-2000"></div>

        <div className='relative text-center text-3xl py-8'>
            {/* Trophy icon accent */}
            <div className="flex justify-center mb-4">
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
                    <div className="relative bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 p-3 rounded-full shadow-lg transform hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Sparkle elements */}
            <div className="absolute top-8 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-twinkle"></div>
            <div className="absolute top-12 right-1/3 w-1.5 h-1.5 bg-orange-400 rounded-full animate-twinkle animation-delay-500"></div>
            <div className="absolute top-6 right-1/4 w-2.5 h-2.5 bg-amber-400 rounded-full animate-twinkle animation-delay-1000"></div>

            <div className="relative inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative">
                    <Title text1={'BEST'} text2={'SELLERS'}></Title>
                </div>
            </div>

            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-700 mt-6 leading-relaxed relative z-10'>
                <span className="inline-block">
                    🔥 <span className="font-semibold text-orange-600">Customer Favorites!</span> 🔥
                </span>
                <br/>
                <span className="mt-2 inline-block">
                    These are the products our customers can't stop raving about. Handpicked winners that have 
                    captured hearts and earned their spot as our top performers.
                </span>
            </p>

            {/* Decorative badge ribbon */}
            <div className="flex justify-center items-center gap-3 mt-6">
                <div className="flex items-center gap-2">
                    <span className="w-8 h-px bg-gradient-to-r from-transparent to-yellow-400"></span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-orange-500 text-sm font-bold tracking-wider">TOP RATED</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="w-8 h-px bg-gradient-to-l from-transparent to-orange-400"></span>
                </div>
            </div>
        </div>
        
        <div className='relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 px-4 sm:px-6 lg:px-8 mt-8'>
            {
                bestSeller.map((item,index)=>(
                    <div 
                        key={index}
                        className="group relative"
                        style={{
                            animation: 'scaleIn 0.5s ease-out forwards',
                            animationDelay: `${index * 150}ms`,
                            opacity: 0
                        }}
                    >
                        {/* Animated gradient border */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-lg opacity-0 group-hover:opacity-75 blur transition duration-500 group-hover:duration-200 animate-gradient"></div>
                        
                        {/* Rank badge */}
                        <div className="absolute -top-3 -left-3 z-20">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-spin-slow blur-sm"></div>
                                <div className="relative bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white transform group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-white font-bold text-sm">#{index + 1}</span>
                                </div>
                            </div>
                        </div>

                        {/* Best seller crown for #1 */}
                        {index === 0 && (
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
                                <div className="text-3xl animate-bounce-slow filter drop-shadow-lg">
                                    👑
                                </div>
                            </div>
                        )}

                        {/* Fire icon for top 3 */}
                        {index < 3 && (
                            <div className="absolute top-2 right-2 z-20 animate-pulse">
                                <span className="text-2xl filter drop-shadow-lg">🔥</span>
                            </div>
                        )}
                        
                        <div className="relative transform transition-all duration-300 group-hover:-translate-y-3 group-hover:scale-105">
                            <ProductItem 
                                id={item._id} 
                                name={item.name} 
                                image={item.image} 
                                price={item.price}
                            />
                        </div>

                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700 pointer-events-none"></div>
                    </div>
                ))
            }
        </div>

        {/* Bottom decorative element */}
        <div className="relative flex justify-center mt-12">
            <div className="flex items-center gap-3">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
                <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                    <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse animation-delay-300"></span>
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse animation-delay-600"></span>
                </div>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            </div>
        </div>

        <style jsx>{`
            @keyframes scaleIn {
                from {
                    opacity: 0;
                    transform: scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            @keyframes twinkle {
                0%, 100% {
                    opacity: 0;
                    transform: scale(0);
                }
                50% {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            @keyframes gradient {
                0%, 100% {
                    background-position: 0% 50%;
                }
                50% {
                    background-position: 100% 50%;
                }
            }

            @keyframes pulse-slow {
                0%, 100% {
                    opacity: 0.3;
                }
                50% {
                    opacity: 0.5;
                }
            }

            @keyframes spin-slow {
                from {
                    transform: rotate(0deg);
                }
                to {
                    transform: rotate(360deg);
                }
            }

            @keyframes bounce-slow {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-10px);
                }
            }

            .animate-twinkle {
                animation: twinkle 2s ease-in-out infinite;
            }

            .animate-gradient {
                background-size: 200% 200%;
                animation: gradient 3s ease infinite;
            }

            .animate-pulse-slow {
                animation: pulse-slow 4s ease-in-out infinite;
            }

            .animate-spin-slow {
                animation: spin-slow 3s linear infinite;
            }

            .animate-bounce-slow {
                animation: bounce-slow 2s ease-in-out infinite;
            }

            .animation-delay-300 {
                animation-delay: 0.3s;
            }

            .animation-delay-500 {
                animation-delay: 0.5s;
            }

            .animation-delay-600 {
                animation-delay: 0.6s;
            }

            .animation-delay-1000 {
                animation-delay: 1s;
            }

            .animation-delay-2000 {
                animation-delay: 2s;
            }
        `}</style>
    </div>
  )
}

export default Bestseller