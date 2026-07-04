import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        // add to cart - when add to cart button is clicked from view & wishlist
        addToCart: (state, action) => {
            const existingProduct = state?.find((item) => item.id == action.payload.id)
            if (existingProduct) {
                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price

            } else {
                state.push({ ...action.payload, quantity: 1, totalPrice: action.payload.price })
            }

        },

        // remove from cart
        removeItemFromCart: (state, action) => {
            return state.filter(item => item.id != action.payload)
        },

        //increment
        increment: (state, action) => {
            const existingProduct = state?.find(item => item.id == action.payload)
            existingProduct.quantity++
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
        },

        //decrement
        decrement: (state, action) => {
            const existingProduct = state?.find(item => item.id == action.payload)
            existingProduct.quantity--
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
        },

        //empty cart
        emptyCart: (state) => {
            return state = []

        }
    }
})

export const { addToCart, removeItemFromCart, increment, decrement, emptyCart } = cartSlice.actions
export default cartSlice.reducer