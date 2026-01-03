import React from 'react'
import { assets } from '../assets/assets'
import logo from '../assets/logoreal.png';
const Footer = () => {
    return (
        <footer className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 mt-40">

            {/* Decorative Blur */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-14 text-sm">

                    {/* Brand */}
                    <div>
                        <img
                            src={logo}
                            className="mb-6 w-36 transition-transform hover:scale-105"
                            alt="Logo"
                        />
                        <p className="w-full md:w-2/3 text-gray-600 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi
                            nisi tempora libero id! Quas repellat commodi nemo exercitationem
                            ut eveniet quasi.
                        </p>
                    </div>

                    {/* Company Links */}
                    <div>
                        <p className="text-lg font-semibold mb-5 text-gray-800 tracking-wide">
                            COMPANY
                        </p>
                        <ul className="flex flex-col gap-2 text-gray-600">
                            {["Home", "About Us", "Delivery", "Privacy Policy"].map(item => (
                                <li
                                    key={item}
                                    className="cursor-pointer hover:text-purple-600 hover:translate-x-1 transition-all"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <p className="text-lg font-semibold mb-5 text-gray-800 tracking-wide">
                            GET IN TOUCH
                        </p>
                        <ul className="flex flex-col gap-2 text-gray-600">
                            <li className="hover:text-pink-600 transition cursor-pointer">
                                +91 - 7024420377
                            </li>
                            <li className="hover:text-pink-600 transition cursor-pointer break-all">
                                harshvardhanpatel281005@gmail.com
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="mt-14">
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                    <p className="py-6 text-center text-xs text-gray-500 tracking-wide">
                        © 2026 Harsh Vardhan Patel — All Rights Reserved
                    </p>
                </div>
            </div>
        </footer>
    );


}

export default Footer