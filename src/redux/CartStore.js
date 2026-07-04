import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./slice/productsSlice"
import wishlistSlice from "./slice/wishlistSlice"
import cartSlice from "./slice/cartSlice"


const CartStore = configureStore({
    reducer: {
        productsReducer: productSlice,
        wishlistReducer: wishlistSlice,
        cartReducer: cartSlice
    }
})

export default CartStore