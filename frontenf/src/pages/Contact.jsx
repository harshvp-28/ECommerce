import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div className="relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-pink-300 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-300 rounded-full blur-3xl opacity-30 pointer-events-none" />

      {/* Header */}
      <div className="relative text-center text-2xl pt-14 border-t border-gray-300">
        <Title text1="CONTACT" text2="US" />
        <p className="mt-3 text-sm text-gray-600 max-w-lg mx-auto">
          We’d love to hear from you — reach out anytime
        </p>
      </div>

      {/* Content */}
      <div className="relative my-16 flex flex-col md:flex-row gap-16 items-center px-6 sm:px-16 mb-32">

        {/* Image */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-3xl blur opacity-40 group-hover:opacity-70 transition" />
          <img
            src={assets.contact_img}
            className="relative w-full md:max-w-[480px] rounded-3xl shadow-2xl transform group-hover:scale-105 transition duration-500"
            alt="Contact"
          />
        </div>

        {/* Contact Card */}
        <div className="flex flex-col justify-center gap-6 bg-white/70 backdrop-blur-2xl p-10 rounded-3xl shadow-xl border border-white/50 md:w-[420px]">

          <div className="inline-block w-fit px-4 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold shadow">
            Our Store
          </div>

          <p className="text-gray-700 leading-relaxed">
            📍 <span className="font-medium text-gray-800">
              Maulana Azad National Institute of Technology
            </span>
            <br />
            Bhopal
          </p>

          <p className="text-gray-700 leading-relaxed">
            📞 <span className="font-medium">7024420377</span>
            <br />
            ✉️ <span className="font-medium break-all">
              harshvardhanpatel281005@gmail.com
            </span>
          </p>

          <button className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition">
            Get Directions
          </button>
        </div>
      </div>

      {/* Newsletter */}
      <div className="relative">
        <NewsletterBox />
      </div>

    </div>
  );

}

export default Contact