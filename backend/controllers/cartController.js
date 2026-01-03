import userModel from "../models/userModel.js"


//add to cart
const addToCart = async (req, res) => {
    try {
        const { itemId, size } = req.body
        const userId = req.userId

        const userData = await userModel.findById(userId)

     
        let cartData = userData.cartData || {}

        if (!cartData[itemId]) {
            cartData[itemId] = {}
        }

        if (!cartData[itemId][size]) {
            cartData[itemId][size] = 0
        }

        cartData[itemId][size] += 1

        await userModel.findByIdAndUpdate(
            userId,
            { cartData },
            { new: true }
        )

        res.json({ success: true, message: 'Added to cart!' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}



//update cart
const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body
    const userId = req.userId

    if (quantity <= 0) {
      // remove size
      await userModel.updateOne(
        { _id: userId },
        { $unset: { [`cartData.${itemId}.${size}`]: "" } }
      )

      // remove product if empty
      await userModel.updateOne(
        { _id: userId, [`cartData.${itemId}`]: {} },
        { $unset: { [`cartData.${itemId}`]: "" } }
      )
    } else {
      await userModel.updateOne(
        { _id: userId },
        { $set: { [`cartData.${itemId}.${size}`]: quantity } }
      )
    }

    res.json({ success: true })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}






//get cart
const getCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.userId)
    res.json({
      success: true,
      cartData: userData.cartData || {}
    })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}


export {addToCart,getCart,updateCart}