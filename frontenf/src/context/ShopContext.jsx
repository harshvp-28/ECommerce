import {createContext, useEffect, useState} from "react"

import { toast } from "react-toastify";
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
export  const ShopContext=createContext();

const ShopContextProvider=(props)=> {
    const currency='$';
    const delivery_fee=10;

    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [products,setProducts]=useState([])

    const [token,setToken]=useState('')

    const navigate = useNavigate()
    const [search,setSearch]=useState('')
    const [showSearch,setShowSearch]=useState(false)

    const [cartItems,setCartItems]=useState({});

    const addToCart=async(itemId,size)=>{
        if(!size) {
            toast.error('Please Select Product Size')
            return;
        }

        let cartData=structuredClone(cartItems);
        if(cartData[itemId]) {
            if(cartData[itemId][size]) {
                cartData[itemId][size]+=1;
            } else {
                cartData[itemId][size]=1;
            }
        } else {
            cartData[itemId]={};
            cartData[itemId][size]=1;
        }
        setCartItems(cartData);

        if(token) {
            try {
                await axios.post(backendUrl+'/api/cart/add',{itemId,size},{headers:{token}})

                
            } catch (error) {
                console.log(error)
                toast.error(error.message)
                
            }
        }
    }

    const getCartCount=()=>{
        let total=0;
        for(const items in cartItems) {
            for(const item in cartItems[items]) {
                try {
                    if(cartItems[items][item] > 0) {
                        total+=cartItems[items][item];
                    }
                } catch (error) {
                    
                }

            }
        }
        return total;
    }

    const updateQty = async (itemId, size, qty) => {
        let cartData = structuredClone(cartItems)

        if (qty <= 0) {
            delete cartData[itemId][size]

            // remove product if no sizes left
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId]
            }
        } else {
            cartData[itemId][size] = qty
        }

        setCartItems(cartData)

        if (token) {
            try {
                await axios.post(
                    backendUrl + '/api/cart/update',
                    { itemId, size, quantity: qty }, // ✅ FIXED
                    { headers: { token } }
                )
            } catch (error) {
                console.log(error)
            }
        }
    }
  

    const getCartAmount = () => {
        let totalamt = 0

        for (const itemId in cartItems) {

            const itemInfo = products.find(
                (product) => product._id === itemId
            )

            // 🔴 CRITICAL GUARD
            if (!itemInfo) continue

            for (const size in cartItems[itemId]) {
                const qty = cartItems[itemId][size]
                if (qty > 0) {
                    totalamt += itemInfo.price * qty
                }
            }
        }

        return totalamt
    }


    const getProductsData=async()=>{
        try {
            const response=await axios.get(`${backendUrl}/api/product/list`)
            
            if(response.data.success) {
                setProducts(response.data.products)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    const getUserCart = async (token) => {
        try {
            const response = await axios.post(
            backendUrl + '/api/cart/get',
            {},
            { headers: { token } }
            )

            if (response.data.success && response.data.cartData) {
            setCartItems(response.data.cartData)
            }
        } catch (error) {
            console.log(error)
        }
    }



    useEffect(()=>{
        getProductsData()
    },[])
    useEffect(()=>{
        if(!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'))
            getUserCart(localStorage.getItem('token'))
        }
    },[])

    const value = {
        products,currency,delivery_fee,search,setSearch,showSearch,setShowSearch,cartItems,addToCart,getCartCount,updateQty,getCartAmount,navigate,backendUrl,token,setToken,setCartItems
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider;
