import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Verify = () => {
    const { navigate, setCartItems, backendUrl, token } = useContext(ShopContext)
    const [searchParams] = useSearchParams()

    const success = searchParams.get('success')
    const orderId = searchParams.get('orderId')

    useEffect(() => {
        if (!token || !orderId) return

        const verifyPayment = async () => {
            try {
               
                const response = await axios.get(
                    `${backendUrl}/api/order/verifyStripe?success=${success}&orderId=${orderId}`,
                    { headers: { token } }
                )

                if (response.data.success) {
                    
                    setCartItems({})
                    navigate('/orders')
                } else {
                    navigate('/cart')
                }
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }

        verifyPayment()
    }, [])   

    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-lg font-medium">Verifying payment...</p>
        </div>
    )
}

export default Verify
