import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl, currency } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
const Orders = ({ token }) => {
  const [orders, setOrders] = useState([])

  const fetchAllOrders = async () => {

    if (!token) {
      return null;
    }

    try {
      const response = await axios.post(backendUrl + '/api/order/list', {}, { headers: { token } })
      if (response.data.success) {
        setOrders(response.data.orders.reverse())
      } else {
        toast.error(response.data.message)
      }

    } catch (error) {
      toast.error(error.message)

    }

  }

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/status', { orderId, status: event.target.value }, { headers: { token } })
      if (response.data.success) {
        await fetchAllOrders()
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)

    }
  }

  useEffect(() => {
    fetchAllOrders();
  }, [token])

  return (
    <div className="relative w-full">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          All Orders
        </h2>
        <span className="text-xs px-3 py-1 rounded-full bg-linear-to-r from-purple-500 to-pink-500 text-white shadow">
          {orders.length} Orders
        </span>
      </div>

      {/* Orders List */}
      <div className="flex flex-col gap-5">

        {orders.map((order, index) => (
          <div
            key={index}
            className="group relative grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr]
          gap-4 items-start rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40
          p-5 md:p-8 shadow-md hover:shadow-xl transition-all duration-300"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-purple-200 to-pink-200 opacity-0 group-hover:opacity-30 blur-xl transition pointer-events-none" />

            {/* Icon */}
            <img
              src={assets.parcel_icon}
              className="w-12 h-12 object-contain"
              alt="Parcel"
            />

            {/* Items + Address */}
            <div className="text-sm text-gray-700">
              <div className="mb-3">
                {order.items.map((item, idx) => (
                  <span key={idx} className="inline-block mr-1">
                    {item.name} × {item.quantity} ({item.size})
                    {idx !== order.items.length - 1 && ","}
                  </span>
                ))}
              </div>

              <p className="font-semibold text-gray-900 mb-1">
                {order.address.firstName} {order.address.lastName}
              </p>

              <p>{order.address.street},</p>
              <p>
                {order.address.city}, {order.address.state}, {order.address.country} - {order.address.zipcode}
              </p>

              <p className="mt-1 text-gray-600">
                📞 {order.address.phone}
              </p>
            </div>

            {/* Order Meta */}
            <div className="text-sm text-gray-700">
              <p className="font-medium">Items: {order.items.length}</p>
              <p className="mt-2">
                Payment Method: <span className="font-medium">{order.paymentMethod}</span>
              </p>
              <p>
                Payment:{" "}
                <span className={`font-semibold ${order.payment ? "text-green-600" : "text-orange-500"}`}>
                  {order.payment ? "Done" : "Pending"}
                </span>
              </p>
              <p className="mt-1">
                Date: {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

            {/* Amount */}
            <p className="font-semibold text-purple-600 text-sm sm:text-base">
              {currency}{order.amount}
            </p>

            {/* Status */}
            <select
              onChange={(event) => statusHandler(event, order._id)}
              value={order.status}
              className="px-4 py-2 rounded-full border border-gray-300 bg-white font-semibold text-sm
            focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {orders.length === 0 && (
        <div className="text-center py-24 text-gray-600">
          <div className="text-6xl mb-4">📦</div>
          <p>No orders found</p>
        </div>
      )}

    </div>
  );

}

export default Orders