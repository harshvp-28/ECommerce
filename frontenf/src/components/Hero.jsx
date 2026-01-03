import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className="relative flex flex-col sm:flex-row border border-gray-400 w-full overflow-hidden bg-linear-to-br from-white via-gray-50 to-pink-50">

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Left Section */}
      <div className="relative w-full sm:w-1/2 flex items-center justify-center py-16 px-6 sm:px-10 backdrop-blur-sm">
        <div className="text-[#414141] space-y-6 transform transition-all duration-700 hover:scale-105">
          <div className="flex items-center gap-2 group">
            <p className="w-8 md:w-11 h-0.5 bg-linear-to-r from-[#414141] to-pink-400 transform origin-left transition-all duration-500 group-hover:w-16"></p>
            <p className="font-medium text-sm md:text-base tracking-widest text-transparent bg-clip-text bg-linear-to-r from-[#414141] to-pink-500 animate-fade-in">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="prata-regular text-4xl sm:py-3 lg:text-6xl leading-relaxed bg-linear-to-r from-[#414141] via-pink-600 to-purple-600 bg-clip-text text-transparent animate-slide-up font-bold tracking-tight">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-2 group cursor-pointer pt-4">
            <p className="font-semibold text-sm md:text-base tracking-wide transition-all duration-300 group-hover:text-pink-600 group-hover:tracking-widest">
              SHOP NOW
            </p>
            <p className="w-8 md:w-11 h-0.5 bg-linear-to-r from-pink-400 to-[#414141] transform origin-right transition-all duration-500 group-hover:w-16 group-hover:bg-linear-to-r group-hover:from-pink-600 group-hover:to-purple-600"></p>
          </div>

          {/* Decorative dots */}
          <div className="flex gap-2 pt-6">
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse animation-delay-200"></span>
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse animation-delay-400"></span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="relative w-full sm:w-1/2 flex justify-center items-center bg-linear-to-br from-[#fde3df] via-pink-100 to-purple-100 overflow-hidden group">
        {/* Animated shimmer effect */}
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-30 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000 ease-in-out"></div>
        
        <div className="relative w-full h-full">
          <img
            src={assets.hero_img}
            alt="hero"
            className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-pink-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/50 rounded-full animate-float"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 border-2 border-white/30 rounded-full animate-float animation-delay-1000"></div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

    </div>
  )
}

export default Hero