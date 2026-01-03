import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='relative overflow-hidden py-20 px-4'>
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-blue-50"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-200 rounded-full filter blur-3xl opacity-20 animate-pulse-slow animation-delay-1000"></div>

        {/* Section header */}
        <div className="relative text-center mb-16">
            <div className="inline-block">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
                    Why Choose Us?
                </h2>
                <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
            </div>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Your satisfaction is our priority. Here's our commitment to you.
            </p>
        </div>

        {/* Policy cards */}
        <div className='relative flex flex-col sm:flex-row justify-around gap-12 sm:gap-6 text-center text-xs sm:text-sm md:text-base text-gray-700 max-w-6xl mx-auto'>
            
            {/* Card 1 - Exchange Policy */}
            <div className="group relative flex-1">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    {/* Icon container */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                        <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-blue-200 group-hover:border-blue-300">
                            <img src={assets.exchange_icon} className='w-10 h-10 object-contain group-hover:rotate-12 transition-transform duration-300' alt="Exchange Icon" />
                        </div>
                    </div>
                    
                    <h3 className='font-bold text-lg mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300'>
                        Easy Exchange Policy
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                        We offer hassle-free exchange policy for your peace of mind
                    </p>
                    
                    {/* Decorative dots */}
                    <div className="flex justify-center gap-1.5 mt-6">
                        <span className="w-2 h-2 rounded-full bg-blue-400 group-hover:animate-bounce"></span>
                        <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:animate-bounce animation-delay-100"></span>
                        <span className="w-2 h-2 rounded-full bg-blue-300 group-hover:animate-bounce animation-delay-200"></span>
                    </div>
                </div>
            </div>

            {/* Card 2 - Return Policy */}
            <div className="group relative flex-1">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    {/* Icon container */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                        <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-purple-50 to-pink-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-purple-200 group-hover:border-purple-300">
                            <img src={assets.quality_icon} className='w-10 h-10 object-contain group-hover:rotate-12 transition-transform duration-300' alt="Quality Icon" />
                        </div>
                    </div>
                    
                    <h3 className='font-bold text-lg mb-3 text-gray-800 group-hover:text-purple-600 transition-colors duration-300'>
                        7 Days Return Policy
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                        We provide 7 days free return policy with no questions asked
                    </p>
                    
                    {/* Decorative dots */}
                    <div className="flex justify-center gap-1.5 mt-6">
                        <span className="w-2 h-2 rounded-full bg-purple-400 group-hover:animate-bounce"></span>
                        <span className="w-2 h-2 rounded-full bg-pink-400 group-hover:animate-bounce animation-delay-100"></span>
                        <span className="w-2 h-2 rounded-full bg-purple-300 group-hover:animate-bounce animation-delay-200"></span>
                    </div>
                </div>
            </div>

            {/* Card 3 - Customer Support */}
            <div className="group relative flex-1">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    {/* Icon container */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                        <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-green-50 to-emerald-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-green-200 group-hover:border-green-300">
                            <img src={assets.support_img} className='w-10 h-10 object-contain group-hover:rotate-12 transition-transform duration-300' alt="Support Icon" />
                        </div>
                    </div>
                    
                    <h3 className='font-bold text-lg mb-3 text-gray-800 group-hover:text-green-600 transition-colors duration-300'>
                        Best Customer Support
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                        We provide 24×7 customer support to assist you anytime
                    </p>
                    
                    {/* Decorative dots */}
                    <div className="flex justify-center gap-1.5 mt-6">
                        <span className="w-2 h-2 rounded-full bg-green-400 group-hover:animate-bounce"></span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:animate-bounce animation-delay-100"></span>
                        <span className="w-2 h-2 rounded-full bg-green-300 group-hover:animate-bounce animation-delay-200"></span>
                    </div>
                </div>
            </div>

        </div>

        <style jsx>{`
            @keyframes pulse-slow {
                0%, 100% {
                    opacity: 0.2;
                    transform: scale(1);
                }
                50% {
                    opacity: 0.3;
                    transform: scale(1.1);
                }
            }

            .animate-pulse-slow {
                animation: pulse-slow 4s ease-in-out infinite;
            }

            .animation-delay-100 {
                animation-delay: 0.1s;
            }

            .animation-delay-200 {
                animation-delay: 0.2s;
            }

            .animation-delay-1000 {
                animation-delay: 1s;
            }
        `}</style>
    </div>
  )
}

export default OurPolicy