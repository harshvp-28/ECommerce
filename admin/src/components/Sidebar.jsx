import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
    return (
        <div className="relative w-[18%] min-h-screen overflow-hidden">

            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-b from-slate-50 via-white to-slate-100 -z-10" />

            {/* Glow Accent */}
            <div className="absolute -top-32 -left-32 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 pointer-events-none" />

            {/* Sidebar Content */}
            <div className="flex flex-col gap-5 pt-10 px-6 text-[15px]">

                {/* Section Title */}
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                    Admin Panel
                </p>

                {/* Add Items */}
                <NavLink
                    to="/add"
                    className={({ isActive }) =>
                        `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
          ${isActive
                            ? "bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                            : "bg-white hover:bg-gray-100 text-gray-700 shadow-sm"
                        }`
                    }
                >
                    <img
                        src={assets.add_icon}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                    />
                    <p className="hidden md:block font-medium">Add Items</p>
                </NavLink>

                {/* List Items */}
                <NavLink
                    to="/list"
                    className={({ isActive }) =>
                        `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
          ${isActive
                            ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                            : "bg-white hover:bg-gray-100 text-gray-700 shadow-sm"
                        }`
                    }
                >
                    <img
                        src={assets.order_icon}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                    />
                    <p className="hidden md:block font-medium">List Items</p>
                </NavLink>

                {/* Orders */}
                <NavLink
                    to="/orders"
                    className={({ isActive }) =>
                        `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
          ${isActive
                            ? "bg-linear-to-r from-pink-600 to-rose-600 text-white shadow-lg"
                            : "bg-white hover:bg-gray-100 text-gray-700 shadow-sm"
                        }`
                    }
                >
                    <img
                        src={assets.order_icon}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                    />
                    <p className="hidden md:block font-medium">Orders</p>
                </NavLink>

            </div>

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-white to-transparent pointer-events-none" />
        </div>
    );

}

export default Sidebar