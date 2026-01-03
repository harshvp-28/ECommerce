import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Placeorder from './pages/Placeorder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Searchbar from './components/Searchbar'
import { ToastContainer, toast } from 'react-toastify';
import Verify from './pages/Verify'
const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* ===== GLOBAL AMBIENT BACKGROUND (same as Home) ===== */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-purple-400 via-pink-200 to-transparent rounded-full blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-blue-400 via-cyan-200 to-transparent rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-yellow-400 via-orange-200 to-transparent rounded-full blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* ===== CONTENT WRAPPER (original padding preserved) ===== */}
      <div className="relative px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">

        {/* Toast */}
        <ToastContainer
          position="top-right"
          autoClose={2500}
          pauseOnHover
          draggable
          theme="light"
        />

        {/* ✅ NAVBAR — UNTOUCHED */}
        <Navbar />

        {/* Searchbar */}
        <Searchbar />

        {/* ROUTES */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:productId" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/place-order" element={<Placeorder />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/verify" element={<Verify />} />
          </Routes>
        </main>

        {/* Footer */}
        <div className="relative mt-24">
          <Footer />
        </div>
      </div>

      {/* ===== GLOBAL ANIMATIONS (same as Home) ===== */}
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

      .animate-blob {
        animation: blob 8s infinite;
      }

      .animation-delay-2000 {
        animation-delay: 2s;
      }

      .animation-delay-4000 {
        animation-delay: 4s;
      }

      /* Smooth scroll */
      html {
        scroll-behavior: smooth;
      }

      /* Scrollbar */
      ::-webkit-scrollbar {
        width: 10px;
      }
      ::-webkit-scrollbar-track {
        background: #f1f1f1;
      }
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(to bottom, #a855f7, #ec4899);
        border-radius: 6px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(to bottom, #9333ea, #db2777);
      }
    `}</style>

    </div>
  );


}

export default App