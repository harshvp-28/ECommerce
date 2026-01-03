import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'

const Cart = () => {
  const { currency, products, cartItems, updateQty, navigate } = useContext(ShopContext)
  const [cartData, setCartData] = useState([])

  useEffect(() => {

    if (products.length > 0) {
      const tempData = []

      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            tempData.push({
              _id: productId,
              size,
              quantity: cartItems[productId][size],
            })
          }
        }
      }

      setCartData(tempData)

    }



  }, [cartItems, products])

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 via-white to-gray-50 pt-20 pb-28">

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="text-center sm:text-left">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight">
            <Title text1="YOUR" text2="CART" />
          </div>
          <p className="mt-3 text-gray-500 text-base">
            Review your selected items before proceeding to checkout
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">

        {/* Cart Items */}
        <div className="space-y-6">

          {cartData.map((item, index) => {
            const productData = products.find(
              (product) => product._id === item._id
            )

            if (!productData) return null

            return (
              <div
                key={`${item._id}-${item.size}`}
                className="group bg-white rounded-3xl p-6
                           border border-gray-100
                           shadow-sm hover:shadow-xl
                           transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">

                  {/* Image */}
                  <div className="relative">
                    <img
                      src={productData.image[0]}
                      alt={productData.name}
                      className="w-28 h-28 object-cover rounded-2xl
                                 bg-gray-100 border"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 leading-snug">
                      {productData.name}
                    </h3>

                    <div className="flex items-center gap-4 mt-3">
                      <p className="text-base font-medium text-gray-900">
                        {currency}{productData.price}
                      </p>

                      <span className="text-xs font-medium px-3 py-1 rounded-full
                                       bg-gray-100 text-gray-600 border">
                        Size {item.size}
                      </span>
                    </div>
                  </div>

                  {/* Quantity + Remove */}
                  <div className="flex items-center gap-5">
                    <input
                      type="number"
                      min={0}
                      value={item.quantity}
                      onChange={(e) => {
                        const qty = Number(e.target.value)
                        if (qty >= 0) {
                          updateQty(item._id, item.size, qty)
                        }
                      }}

                      className="w-16 text-center text-lg font-medium
                                 border rounded-xl py-1.5
                                 focus:outline-none
                                 focus:ring-2 focus:ring-gray-300"
                    />

                    <img
                      src={assets.bin_icon}
                      alt="Remove"
                      onClick={() =>
                        updateQty(item._id, item.size, 0)
                      }
                      className="w-5 cursor-pointer opacity-60
                                 group-hover:opacity-100
                                 hover:scale-110
                                 transition-all"
                    />
                  </div>
                </div>
              </div>
            )
          })}

        </div>

        {/* Cart Total */}
        <div className="lg:sticky lg:top-28 h-fit">
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={() => navigate('/place-order')} className='cursor-pointer bg-black text-white text-sm my-8 px-8 py-3'>Procced To CheckOut</button>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart
