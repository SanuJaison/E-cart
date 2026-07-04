import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "Wishlist",
    initialState: [],
    reducers: {
        // add to wishlist
        addToWishlist: (state, action) => {
            state.push(action.payload)
        },

        // Remove from Wishlist
        removeFromWishlist: (state, action) => {
            return state.filter((item) => item.id != action.payload)
        }
    }
})

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer