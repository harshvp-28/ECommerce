import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div className="relative overflow-hidden">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 animate-gradient-x" />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-xl" />

      {/* Floating Color Orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-pink-400 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-purple-400 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* ABOUT HEADER */}
      <div className="relative text-center pt-14 border-t border-gray-300">
        <Title text1="ABOUT" text2="US" />
        <p className="mt-4 text-sm text-gray-700 max-w-xl mx-auto">
          A story of creativity, quality, and passion for building meaningful experiences
        </p>
      </div>

      {/* ABOUT SECTION */}
      <div className="relative my-20 flex flex-col md:flex-row gap-20 items-center px-6 sm:px-16">

        {/* Image */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-500 rounded-3xl blur opacity-40 group-hover:opacity-70 transition" />
          <img
            src={assets.about_img}
            className="relative w-full md:max-w-[460px] rounded-3xl shadow-2xl transform group-hover:scale-105 transition duration-500"
            alt="About"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6 md:w-2/4 bg-white/70 backdrop-blur-2xl p-10 rounded-3xl shadow-xl border border-white/50">
          <p className="text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis
            quibusdam temporibus ea voluptas repellat quo quia, eius ipsa quas
            esse ab rem veritatis.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            voluptatem ipsam, minus aperiam consequatur architecto non temporibus.
          </p>

          <div className="inline-block w-fit px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm shadow-lg">
            Our Mission
          </div>

          <p className="text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae
            exercitationem iusto iste dolor sit ipsam. Et voluptas iste
            reprehenderit vero ea aliquid.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="relative text-center py-10">
        <Title text1="WHY" text2="CHOOSE US" />
        <p className="mt-3 text-sm text-gray-700 max-w-lg mx-auto">
          Designed to deliver excellence at every step
        </p>
      </div>

      {/* CARDS */}
      <div className="relative flex flex-col md:flex-row gap-8 px-6 sm:px-16 mb-28">

        {[
          {
            title: "Quality Assurance",
            color: "from-pink-500 to-rose-500",
            text:
              "We ensure premium quality through strict checks and attention to detail."
          },
          {
            title: "Convenience",
            color: "from-purple-500 to-indigo-500",
            text:
              "Seamless experience from browsing to checkout with maximum comfort."
          },
          {
            title: "Exceptional Support",
            color: "from-indigo-500 to-cyan-500",
            text:
              "Customer-first approach with fast, friendly, and reliable service."
          }
        ].map((card, idx) => (
          <div
            key={idx}
            className="group flex-1 relative rounded-3xl p-[2px] bg-gradient-to-br hover:scale-105 transition duration-500"
            style={{ backgroundImage: `linear-gradient(to bottom right, ${card.color})` }}
          >
            <div className="h-full bg-white/80 backdrop-blur-xl rounded-3xl px-10 py-12 shadow-xl">
              <div className={`inline-block px-4 py-1 mb-4 rounded-full bg-gradient-to-r ${card.color} text-white text-xs font-semibold`}>
                FEATURE
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {card.text}
              </p>
            </div>
          </div>
        ))}

      </div>

      {/* NEWSLETTER */}
      <div className="relative">
        <NewsletterBox />
      </div>

      {/* Gradient Animation */}
      <style jsx>{`
      @keyframes gradient-x {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      .animate-gradient-x {
        background-size: 400% 400%;
        animation: gradient-x 18s ease infinite;
      }
    `}</style>

    </div>
  );


}

export default About