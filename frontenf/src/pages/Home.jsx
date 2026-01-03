import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import Bestseller from '../components/Bestseller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'

const Home = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">

      {/* ===== GLOBAL AMBIENT BACKGROUND ===== */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-pink-300 rounded-full blur-[140px] opacity-30 animate-blob" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-purple-300 rounded-full blur-[140px] opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-blue-300 rounded-full blur-[140px] opacity-30 animate-blob animation-delay-4000" />
      </div>

      {/* ===== HERO ===== */}
      <section className="relative animate-fade-in-down">
        <Hero />
      </section>

      {/* ===== SECTION DIVIDER ===== */}
      <div className="flex justify-center my-20">
        <div className="flex items-center gap-4">
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse shadow-lg" />
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        </div>
      </div>

      {/* ===== LATEST COLLECTION ===== */}
      <section className="relative animate-fade-in-up animation-delay-300">
        <LatestCollection />
      </section>

      {/* ===== WAVE SEPARATOR ===== */}
      <div className="relative my-24">
        <svg className="w-full h-24" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64V0H0Z"
            className="fill-purple-200 opacity-30"
          />
        </svg>
      </div>

      {/* ===== BESTSELLER ===== */}
      <section className="relative animate-fade-in-up animation-delay-600">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 via-orange-200 to-rose-200 opacity-20 blur-3xl pointer-events-none" />
        <div className="relative">
          <Bestseller />
        </div>
      </section>

      {/* ===== PLAYFUL DOT RHYTHM ===== */}
      <div className="flex justify-center my-24 gap-3">
        {["purple", "pink", "blue", "yellow", "orange"].map((c, i) => (
          <span
            key={i}
            className={`w-2.5 h-2.5 rounded-full bg-${c}-400 animate-bounce`}
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      {/* ===== POLICY ===== */}
      <section className="relative animate-fade-in-up animation-delay-900">
        <OurPolicy />
      </section>

      {/* ===== SPARKLES ===== */}
      <div className="relative my-20">
        <div className="absolute left-1/4 top-0 w-2 h-2 bg-purple-400 rounded-full animate-twinkle" />
        <div className="absolute right-1/3 top-4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-twinkle animation-delay-500" />
        <div className="absolute left-1/3 top-8 w-2.5 h-2.5 bg-blue-400 rounded-full animate-twinkle animation-delay-1000" />
        <div className="absolute right-1/4 top-2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-twinkle animation-delay-1500" />
      </div>

      {/* ===== NEWSLETTER ===== */}
      <section className="relative animate-fade-in-up animation-delay-1200">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200 opacity-30 blur-3xl pointer-events-none" />
        <div className="relative">
          <NewsletterBox />
        </div>
      </section>

      {/* ===== END MARKER ===== */}
      <div className="flex justify-center mt-24 mb-10">
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <div className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          </div>
          <div className="w-px h-10 bg-gradient-to-b from-purple-400 via-pink-400 to-transparent" />
        </div>
      </div>

      {/* ===== ANIMATIONS ===== */}
      <style jsx>{`
      @keyframes fade-in-down {
        from { opacity: 0; transform: translateY(-30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes blob {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(30px, -40px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.95); }
      }
      @keyframes twinkle {
        0%, 100% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
      }

      .animate-fade-in-down { animation: fade-in-down 1s ease-out; }
      .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; opacity: 0; }
      .animate-blob { animation: blob 8s infinite; }
      .animate-twinkle { animation: twinkle 3s infinite ease-in-out; }

      .animation-delay-300 { animation-delay: .3s; }
      .animation-delay-600 { animation-delay: .6s; }
      .animation-delay-900 { animation-delay: .9s; }
      .animation-delay-1200 { animation-delay: 1.2s; }
      .animation-delay-2000 { animation-delay: 2s; }
      .animation-delay-4000 { animation-delay: 4s; }
    `}</style>
    </div>
  )

}



export default Home