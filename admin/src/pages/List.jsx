import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App'
import { toast } from 'react-toastify'

const List = ({ token }) => {

  const [list, setList] = useState([])
  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message)
      }

    } catch (error) {
      console.log(error.message);
      toast.error(error.message)

    }
  }

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(backendUrl + '/api/product/remove', { id }, { headers: { token } })
      if (response.data.success) {
        toast.success(response.data.message)
        await fetchList();
      } else {
        toast.error(response.data.message)
      }


    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }


  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="relative w-full">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          All Products
        </h2>
        <span className="text-xs px-3 py-1 rounded-full bg-linear-to-r from-purple-500 to-pink-500 text-white shadow">
          {list.length} Items
        </span>
      </div>

      {/* Table Container */}
      <div className="relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl">

        {/* Table Head */}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center px-4 py-3 bg-linear-to-r from-gray-100 to-gray-50 text-sm font-semibold text-gray-700 border-b">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span className="text-center">Action</span>
        </div>

        {/* Product Rows */}
        <div className="flex flex-col divide-y">
          {list.map((item, index) => (
            <div
              key={index}
              className="group grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-3 px-4 py-3 text-sm transition hover:bg-linear-to-r hover:from-purple-50 hover:to-pink-50"
            >

              {/* Image */}
              <img
                src={item.image[0]}
                className="w-14 h-14 object-cover rounded-xl shadow group-hover:scale-105 transition"
                alt={item.name}
              />

              {/* Name */}
              <p className="font-medium text-gray-800">
                {item.name}
              </p>

              {/* Category */}
              <p className="text-gray-600">
                {item.category}
              </p>

              {/* Price */}
              <p className="font-semibold text-purple-600">
                {currency}{item.price}
              </p>

              {/* Action */}
              <div className="flex justify-end md:justify-center">
                <button
                  onClick={() => removeProduct(item._id)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition shadow-sm hover:shadow-md"
                  title="Delete Product"
                >
                  ✕
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {list.length === 0 && (
        <div className="text-center py-20 text-gray-600">
          <div className="text-5xl mb-3">📦</div>
          <p>No products found</p>
        </div>
      )}

    </div>
  );

}

export default List