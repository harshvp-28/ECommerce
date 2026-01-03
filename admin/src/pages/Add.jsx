import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
const Add = ({ token }) => {

    const [image1, setImage1] = useState(false)
    const [image2, setImage2] = useState(false)
    const [image3, setImage3] = useState(false)
    const [image4, setImage4] = useState(false)

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("Men")

    const [subcategory, setSubCategory] = useState("Topwear")
    const [bestseller, setBestSeller] = useState(false)
    const [sizes, setSizes] = useState([])

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData()
            formData.append("name", name)
            formData.append("description", description)
            formData.append("price", price)
            formData.append("category", category)
            formData.append("subcategory", subcategory)
            formData.append("bestseller", bestseller)
            formData.append("sizes", JSON.stringify(sizes))

            image1 && formData.append("image1", image1)
            image2 && formData.append("image2", image2)
            image3 && formData.append("image3", image3)
            image4 && formData.append("image4", image4)

            const response = await axios.post(backendUrl + "/api/product/add", formData, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                setName('')
                setDescription('')
                setImage1(false)
                setImage2(false)
                setImage3(false)
                setImage4(false)
                setPrice('')

            } else {
                toast.error(response.data.message)
            }


        } catch (error) {
            console.log(error.message);
            toast.error(error.message)

        }
    }


    return (
        <form
            onSubmit={onSubmitHandler}
            className="relative w-full flex flex-col gap-6 p-8 rounded-3xl bg-white/70 backdrop-blur-xl shadow-2xl border border-white/40"
        >
            {/* ===== TITLE STRIP ===== */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">
                    Add New Product
                </h2>
                <span className="text-xs px-3 py-1 rounded-full bg-linear-to-r from-purple-500 to-pink-500 text-white shadow">
                    Admin Panel
                </span>
            </div>

            {/* ===== IMAGE UPLOAD ===== */}
            <div>
                <p className="mb-3 font-medium text-gray-700">Upload Images</p>
                <div className="flex gap-4 flex-wrap">
                    {[image1, image2, image3, image4].map((img, i) => (
                        <label
                            key={i}
                            htmlFor={`image${i + 1}`}
                            className="relative group w-24 h-24 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 hover:border-pink-400 transition"
                        >
                            <img
                                src={!img ? assets.upload_area : URL.createObjectURL(img)}
                                className={`object-cover ${img ? "w-full h-full" : "w-10 opacity-60"
                                    }`}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs transition">
                                Change
                            </div>
                            <input
                                type="file"
                                id={`image${i + 1}`}
                                hidden
                                onChange={(e) => {
                                    [setImage1, setImage2, setImage3, setImage4][i](
                                        e.target.files[0]
                                    );
                                }}
                            />
                        </label>
                    ))}
                </div>
            </div>

            {/* ===== NAME ===== */}
            <div>
                <p className="mb-1 text-gray-700">Product Name</p>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="input-field"
                    type="text"
                    placeholder="Enter product name"
                    required
                />
            </div>

            {/* ===== DESCRIPTION ===== */}
            <div>
                <p className="mb-1 text-gray-700">Product Description</p>
                <textarea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="input-field min-h-22.5"
                    placeholder="Write product details here"
                    required
                />
            </div>

            {/* ===== CATEGORY / SUB / PRICE ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                    <p className="mb-1 text-gray-700">Category</p>
                    <select onChange={(e) => setCategory(e.target.value)} className="input-field">
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                </div>

                <div>
                    <p className="mb-1 text-gray-700">Subcategory</p>
                    <select
                        onChange={(e) => setSubCategory(e.target.value)}
                        className="input-field"
                    >
                        <option value="Topwear">Top Wear</option>
                        <option value="Bottomwear">Bottom Wear</option>
                        <option value="Winterwear">Winter Wear</option>
                    </select>
                </div>

                <div>
                    <p className="mb-1 text-gray-700">Price</p>
                    <input
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        className="input-field"
                        type="number"
                        placeholder="₹100"
                    />
                </div>
            </div>

            {/* ===== SIZES ===== */}
            <div>
                <p className="mb-2 text-gray-700">Available Sizes</p>
                <div className="flex gap-3 flex-wrap">
                    {["S", "M", "L", "XL", "XXL"].map((s) => (
                        <div
                            key={s}
                            onClick={() =>
                                setSizes((prev) =>
                                    prev.includes(s)
                                        ? prev.filter((i) => i !== s)
                                        : [...prev, s]
                                )
                            }
                            className={`px-4 py-2 rounded-full cursor-pointer text-sm font-medium transition ${sizes.includes(s)
                                    ? "bg-linear-to-r from-pink-500 to-purple-500 text-white shadow"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                        >
                            {s}
                        </div>
                    ))}
                </div>
            </div>

            {/* ===== BESTSELLER ===== */}
            <div className="flex items-center gap-3 mt-2">
                <input
                    onChange={() => setBestSeller((prev) => !prev)}
                    checked={bestseller}
                    type="checkbox"
                    id="bestseller"
                    className="accent-pink-500 w-4 h-4"
                />
                <label htmlFor="bestseller" className="cursor-pointer text-gray-700">
                    Mark as Bestseller
                </label>
            </div>

            {/* ===== SUBMIT ===== */}
            <button
                type="submit"
                className="mt-6 w-fit px-8 py-3 rounded-full bg-linear-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition"
            >
                Add Product
            </button>

            {/* ===== STYLES ===== */}
            <style jsx>{`
      .input-field {
        width: 100%;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid #d1d5db;
        font-size: 14px;
        transition: all 0.25s ease;
      }
      .input-field:focus {
        outline: none;
        border-color: #ec4899;
        box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.25);
      }
    `}</style>
        </form>
    );

}

export default Add