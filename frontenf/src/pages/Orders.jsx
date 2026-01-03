import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const Orders = () => {

  const { backendUrl, token, currency } = useContext(ShopContext)

  const [orderData, setOrderData] = useState([])
  const loadOrderData = async () => {
    try {
      if (!token) {
        return null
      }

      const response = await axios.post(backendUrl + '/api/order/userorders', {}, { headers: { token } })
      if (response.data.success) {
        let allOrderItems = []
        response.data.orders.map((order) => {
          order.items.map((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrderItems.push(item)
          })
        })
        setOrderData(allOrderItems.reverse())
      }



    } catch (error) {

    }
  }
  useEffect(() => {
    loadOrderData()
  }, [token])

  return (
    <div className="relative overflow-hidden border-t pt-20">

      {/* Background Accents */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-300 rounded-full blur-3xl opacity-25 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-pink-300 rounded-full blur-3xl opacity-25 pointer-events-none" />

      {/* Title */}
      <div className="relative text-2xl mb-12">
        <Title text1="MY" text2="ORDERS" />
        <p className="mt-3 text-sm text-gray-600 max-w-md">
          Track, review, and manage all your recent purchases in one place
        </p>
      </div>

      {/* Orders */}
      <div className="relative flex flex-col gap-6">
        {orderData.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl px-6 py-6 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
          >
            {/* Glow on Hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200 to-pink-200 opacity-0 group-hover:opacity-30 blur-xl transition pointer-events-none" />

            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-gray-700">

              {/* Left */}
              <div className="flex items-start gap-6 text-sm">
                <img
                  src={item.image[0]}
                  className="w-20 rounded-xl shadow-md group-hover:scale-105 transition-transform"
                  alt={item.name}
                />

                <div>
                  <p className="sm:text-base font-semibold text-gray-900">
                    {item.name}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                    <p className="text-lg font-semibold text-purple-600">
                      {currency}{item.price}
                    </p>
                    <p>Qty: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>

                  <p className="mt-2">
                    Date:{" "}
                    <span className="text-gray-500">
                      {new Date(item.date).toDateString()}
                    </span>
                  </p>

                  <p className="mt-1">
                    Payment:{" "}
                    <span className="text-gray-500">
                      {item.paymentMethod}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="md:w-1/3 flex md:flex-col items-start md:items-end justify-between gap-4">

                {/* Status */}
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium">
                    {item.status}
                  </span>
                </div>

                {/* Button */}
                <button
                  onClick={loadOrderData}
                  className="px-6 py-2 rounded-full border border-purple-300 text-purple-600 font-medium text-sm hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white hover:border-transparent transition-all shadow-sm hover:shadow-lg"
                >
                  Track Order
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {orderData.length === 0 && (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-700 font-medium">
            You haven’t placed any orders yet
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Your orders will appear here once you make a purchase
          </p>
        </div>
      )}

    </div>
  );

}

export default Orders