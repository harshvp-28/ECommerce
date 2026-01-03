import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const CartTotal = () => {
  const { getCartAmount, currency, delivery_fee } = useContext(ShopContext)

  const subtotal = getCartAmount()
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card */}
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

        {/* Gradient Accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-black via-gray-700 to-black" />

        {/* Content */}
        <div className="p-6 sm:p-8">

          {/* Title */}
          <div className="mb-6">
            <div className='text-3xl'>
                <Title text1="CART" text2="TOTALS" />
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Review your order summary
            </p>
          </div>

          {/* Price Details */}
          <div className="flex flex-col gap-4 text-sm">

            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-800">
                {currency}{subtotal}.00
              </span>
            </div>

            <div className="border-t border-dashed" />

            {/* Shipping */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Shipping Fee</span>
              <span className="font-medium text-gray-800">
                {currency}{delivery_fee}.00
              </span>
            </div>

            <div className="border-t" />

            {/* Total */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-base font-semibold text-gray-900">
                Total
              </span>
              <span className="text-xl font-bold text-black">
                {currency}{total}.00
              </span>
            </div>

          </div>

          {/* Optional Info */}
          <p className="text-xs text-gray-400 mt-6 leading-relaxed">
            Taxes and discounts, if applicable, will be calculated at checkout.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
