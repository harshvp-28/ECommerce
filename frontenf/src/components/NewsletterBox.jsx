import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler = (event)=>{
        event.preventDefault()
    }

  return (
    <div className='text-center relative overflow-hidden py-16 px-4'>
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"></div>
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full filter blur-3xl opacity-30 animate-float animation-delay-2000"></div>

        {/* Decorative icons */}
        <div className="absolute top-8 left-8 text-4xl opacity-20 animate-spin-slow">✨</div>
        <div className="absolute top-12 right-12 text-3xl opacity-20 animate-bounce-slow">💌</div>
        <div className="absolute bottom-8 left-16 text-3xl opacity-20 animate-pulse">🎁</div>
        <div className="absolute bottom-12 right-8 text-2xl opacity-20 animate-spin-slow animation-delay-1000">⭐</div>

        <div className="relative z-10">
            {/* Badge */}
            <div className="flex justify-center mb-6">
                <div className="relative inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg animate-pulse-glow">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                    <span className="relative">🎉 EXCLUSIVE OFFER</span>
                </div>
            </div>

            {/* Main heading with gradient */}
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-4 animate-fade-in leading-tight'>
                Subscribe Now & Get
                <span className="block mt-2 text-4xl sm:text-5xl lg:text-6xl">20% OFF</span>
            </h2>
            
            <p className='text-gray-600 mt-4 text-sm sm:text-base max-w-md mx-auto leading-relaxed'>
                Join our exclusive community and be the first to know about 
                <span className="font-semibold text-purple-600"> new arrivals</span>, 
                <span className="font-semibold text-pink-600"> special deals</span>, and 
                <span className="font-semibold text-indigo-600"> insider tips</span>!
            </p>

            {/* Form with enhanced styling */}
            <div className='w-full sm:w-2/3 lg:w-1/2 mx-auto my-8 relative group'>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-full opacity-50 group-hover:opacity-100 blur transition duration-500 group-hover:duration-200 animate-gradient-slow"></div>
                
                <div className='relative flex items-center gap-0 bg-white rounded-full shadow-2xl overflow-hidden border-2 border-transparent group-hover:border-white transition-all duration-300'>
                    <div className="flex-1 flex items-center pl-6 py-1">
                        <span className="text-gray-400 mr-2 text-xl">📧</span>
                        <input 
                            className='w-full outline-none py-4 text-gray-700 placeholder-gray-400' 
                            type='email' 
                            placeholder='Enter your email address'
                            required
                        />
                    </div>
                    
                    <button 
                        onClick={onSubmitHandler}
                        type='button' 
                        className='relative bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white font-bold text-xs sm:text-sm px-6 sm:px-10 py-4 sm:py-5 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95 overflow-hidden group/button'
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative flex items-center gap-2">
                            SUBSCRIBE
                            <span className="text-lg">→</span>
                        </span>
                    </button>
                </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mt-8 text-xs sm:text-sm text-gray-500">
                <div className="flex items-center gap-2 animate-fade-in-up animation-delay-300">
                    <span className="text-green-500 text-lg">✓</span>
                    <span>No spam, ever</span>
                </div>
                <div className="flex items-center gap-2 animate-fade-in-up animation-delay-600">
                    <span className="text-green-500 text-lg">✓</span>
                    <span>Unsubscribe anytime</span>
                </div>
                <div className="flex items-center gap-2 animate-fade-in-up animation-delay-900">
                    <span className="text-green-500 text-lg">✓</span>
                    <span>Exclusive deals only</span>
                </div>
            </div>

            {/* Social proof */}
            <div className="mt-8 flex justify-center items-center gap-2 text-sm text-gray-600 animate-fade-in-up animation-delay-1200">
                <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-indigo-400 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 border-2 border-white"></div>
                </div>
                <span className="font-semibold text-purple-600">10,000+</span>
                <span>happy subscribers</span>
            </div>
        </div>

        <style jsx>{`
            @keyframes float {
                0%, 100% {
                    transform: translate(0, 0);
                }
                50% {
                    transform: translate(20px, -20px);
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
                    transform: translateY(-15px);
                }
            }

            @keyframes pulse-glow {
                0%, 100% {
                    box-shadow: 0 0 20px rgba(168, 85, 247, 0.5);
                }
                50% {
                    box-shadow: 0 0 40px rgba(236, 72, 153, 0.8);
                }
            }

            @keyframes fade-in {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes fade-in-up {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes gradient-slow {
                0%, 100% {
                    background-position: 0% 50%;
                }
                50% {
                    background-position: 100% 50%;
                }
            }

            .animate-float {
                animation: float 6s ease-in-out infinite;
            }

            .animate-spin-slow {
                animation: spin-slow 20s linear infinite;
            }

            .animate-bounce-slow {
                animation: bounce-slow 3s ease-in-out infinite;
            }

            .animate-pulse-glow {
                animation: pulse-glow 2s ease-in-out infinite;
            }

            .animate-fade-in {
                animation: fade-in 1s ease-out;
            }

            .animate-fade-in-up {
                animation: fade-in-up 0.8s ease-out forwards;
                opacity: 0;
            }

            .animate-gradient-slow {
                background-size: 200% 200%;
                animation: gradient-slow 3s ease infinite;
            }

            .animation-delay-300 {
                animation-delay: 0.3s;
            }

            .animation-delay-600 {
                animation-delay: 0.6s;
            }

            .animation-delay-900 {
                animation-delay: 0.9s;
            }

            .animation-delay-1000 {
                animation-delay: 1s;
            }

            .animation-delay-1200 {
                animation-delay: 1.2s;
            }

            .animation-delay-2000 {
                animation-delay: 2s;
            }
        `}</style>
    </div>
  )
}

export default NewsletterBox