import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext)

  const [showFilter, setShowFilter] = useState(false)

  const [filterProducts, setFilterProducts] = useState([]);

  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])

  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))

    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  useEffect(() => {
    console.log(category)
  }, [category])


  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))

    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  useEffect(() => {
    console.log(subCategory)
  }, [subCategory])

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }



    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    setFilterProducts(productsCopy)
  }

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products])


  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)))
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)))
        break;

      default:
        applyFilter();
        break;
    }
  }

  useEffect(() => {
    sortProduct();
  }, [sortType])


  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Decorative Blurs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-10 pt-10 border-t border-gray-200 px-4 sm:px-10">

        {/* ================= FILTER SIDEBAR ================= */}
        <div className="min-w-[260px]">

          {/* Filter Toggle */}
          <div
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center justify-between cursor-pointer bg-white rounded-xl px-4 py-3 shadow-md hover:shadow-lg transition sm:hidden"
          >
            <span className="font-semibold text-gray-800">Filters</span>
            <img
              src={assets.dropdown_icon}
              className={`h-3 transition-transform ${showFilter ? 'rotate-90' : ''}`}
            />
          </div>

          {/* Category */}
          <div className={`mt-6 bg-white rounded-2xl shadow-md p-5 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className="font-semibold text-gray-800 mb-4 tracking-wide">Categories</p>
            <div className="space-y-3 text-gray-700">
              {["Men", "Women", "Kids"].map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    value={cat}
                    onChange={toggleCategory}
                    className="accent-purple-600 w-4 h-4"
                  />
                  <span className="group-hover:text-purple-600 transition">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* SubCategory */}
          <div className={`mt-6 bg-white rounded-2xl shadow-md p-5 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className="font-semibold text-gray-800 mb-4 tracking-wide">Type</p>
            <div className="space-y-3 text-gray-700">
              {[
                { label: "Top Wear", value: "Topwear" },
                { label: "Bottom Wear", value: "Bottomwear" },
                { label: "Winter Wear", value: "Winterwear" },
              ].map(type => (
                <label key={type.value} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    value={type.value}
                    onChange={toggleSubCategory}
                    className="accent-pink-600 w-4 h-4"
                  />
                  <span className="group-hover:text-pink-600 transition">
                    {type.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ================= PRODUCTS SECTION ================= */}
        <div className="flex-1">

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <Title text1="ALL" text2="COLLECTIONS" />

            <select
              onChange={(e) => setSortType(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white shadow-sm hover:shadow-md transition focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filterProducts.map((item, index) => (
              <div
                key={index}
                className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl rounded-xl"
              >
                <ProductItem
                  id={item._id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filterProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                No Products Found
              </h2>
              <p className="text-gray-600 mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={() => {
                  setCategory([]);
                  setSubCategory([]);
                }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:scale-105 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

}

export default Collection