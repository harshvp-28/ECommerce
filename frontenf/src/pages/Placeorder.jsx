import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Placeorder = () => {

  const [method, setMethod] = useState('cod')
  const { navigate, token, backendUrl, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (e) => {
    const name = e.target.name
    const value = e.target.value

    setFormData(data => ({ ...data, [name]: value }))


  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Order Payment',
      description: 'Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        console.log(response)
        try {
          const { data } = await axios.post(backendUrl + '/api/order/verifyRazorpay', response, { headers: { token } })
          if (data.success) {
            navigate('/orders')
            setCartItems({})
          }
        } catch (error) {
          console.log(error);
          toast.error(error)


        }
      }

    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {

      let orderItems = []
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }
      switch (method) {
        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/place', orderData, { headers: { token } })
          if (response.data.success) {
            setCartItems({})
            navigate('/orders')
          } else {
            toast.error(response.data.message)
          }


          break;

        case 'stripe':
          const responseStripe = await axios.post(backendUrl + '/api/order/stripe', orderData, { headers: { token } })
          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data
            window.location.replace(session_url)
          } else {
            toast.error(responseStripe.data.message)
          }



          break;

        case 'razorpay':

          const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay', orderData, { headers: { token } })
          if (responseRazorpay.data.success) {
            initPay(responseRazorpay.data.order)

          }



          break;


        default:
          break;
      }




    } catch (error) {
      console.log(error);
      toast.error(error.message)


    }


  }

  return (
    <form onSubmit={onSubmitHandler} className="relative overflow-hidden pt-10 sm:pt-16 min-h-[85vh]">

      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-300 rounded-full blur-3xl opacity-25 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-pink-300 rounded-full blur-3xl opacity-25 pointer-events-none" />

      {/* Main Container */}
      <div className="relative flex flex-col lg:flex-row gap-16 justify-between">

        {/* ================= LEFT : DELIVERY INFO ================= */}
        <div className="flex flex-col gap-5 w-full lg:max-w-[500px] bg-white/70 backdrop-blur-2xl p-8 rounded-3xl shadow-xl border border-white/50">

          <div className="text-xl sm:text-2xl mb-4">
            <Title text1="DELIVERY" text2="INFORMATION" />
            <p className="text-sm text-gray-600 mt-2">
              Please enter accurate delivery details
            </p>
          </div>

          <div className="flex gap-4">
            <input required name="firstName" value={formData.firstName} onChange={onChangeHandler}
              placeholder="First Name"
              className="input-style" />
            <input required name="lastName" value={formData.lastName} onChange={onChangeHandler}
              placeholder="Last Name"
              className="input-style" />
          </div>

          <input required name="email" value={formData.email} onChange={onChangeHandler}
            placeholder="Email Address"
            className="input-style" />

          <input required name="street" value={formData.street} onChange={onChangeHandler}
            placeholder="Street Address"
            className="input-style" />

          <div className="flex gap-4">
            <input required name="city" value={formData.city} onChange={onChangeHandler}
              placeholder="City"
              className="input-style" />
            <input required name="state" value={formData.state} onChange={onChangeHandler}
              placeholder="State"
              className="input-style" />
          </div>

          <div className="flex gap-4">
            <input required name="zipcode" value={formData.zipcode} onChange={onChangeHandler}
              placeholder="Zip Code"
              className="input-style" />
            <input required name="country" value={formData.country} onChange={onChangeHandler}
              placeholder="Country"
              className="input-style" />
          </div>

          <input required name="phone" value={formData.phone} onChange={onChangeHandler}
            placeholder="Phone Number"
            className="input-style" />
        </div>

        {/* ================= RIGHT : ORDER SUMMARY ================= */}
        <div className="w-full lg:max-w-[480px] flex flex-col gap-10">

          {/* Cart Total */}
          <div className="sticky top-28 bg-white/70 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/50 p-6">
            <CartTotal />
          </div>

          {/* Payment */}
          <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/50 p-6">

            <div className="text-2xl mb-6">
              <Title text1="PAYMENT" text2="METHOD" />
            </div>

            <div className="flex flex-col lg:flex-row gap-4">

              {/* Stripe */}
              <div
                onClick={() => setMethod('stripe')}
                className={`payment-card ${method === 'stripe' ? 'active' : ''}`}
              >
                <span className={`radio ${method === 'stripe' ? 'checked' : ''}`} />
                <img src={assets.stripe_logo} className="h-5" />
              </div>

              {/* Razorpay */}
              <div
                onClick={() => setMethod('razorpay')}
                className={`payment-card ${method === 'razorpay' ? 'active' : ''}`}
              >
                <span className={`radio ${method === 'razorpay' ? 'checked' : ''}`} />
                <img src={assets.razorpay_logo} className="h-5" />
              </div>

              {/* COD */}
              <div
                onClick={() => setMethod('cod')}
                className={`payment-card ${method === 'cod' ? 'active' : ''}`}
              >
                <span className={`radio ${method === 'cod' ? 'checked' : ''}`} />
                <span className="text-sm font-medium text-gray-600">
                  Cash on Delivery
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="w-full text-right mt-10">
              <button
                type="submit"
                className="px-16 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
      .input-style {
        width: 100%;
        border: 1px solid #d1d5db;
        border-radius: 12px;
        padding: 10px 14px;
        font-size: 14px;
        transition: all 0.3s;
        background: white;
      }
      .input-style:focus {
        outline: none;
        border-color: #a855f7;
        box-shadow: 0 0 0 3px rgba(168,85,247,0.25);
      }

      .payment-card {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 12px;
        border: 1px solid #d1d5db;
        padding: 12px 18px;
        border-radius: 16px;
        cursor: pointer;
        background: white;
        transition: all 0.3s;
      }
      .payment-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      }
      .payment-card.active {
        border-color: #a855f7;
        background: linear-gradient(to right, rgba(168,85,247,0.1), rgba(236,72,153,0.1));
      }

      .radio {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid #9ca3af;
      }
      .radio.checked {
        background: #22c55e;
        border-color: #22c55e;
      }
    `}</style>
    </form>
  );

}

export default Placeorder
