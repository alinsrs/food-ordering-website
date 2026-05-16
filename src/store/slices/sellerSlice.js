import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    restaurantId: null,
    currentUser: null,
}

const sellerSlice = createSlice({
    name: 'seller',
    initialState,
    reducers: {
        setSellerData: (state, action) => {
            state.currentUser = action.payload;
            state.restaurantId = action.payload?.restaurant?.id;
        },
        setRestaurantId: (state, action) => {
            state.restaurantId = action.payload;
        },
        clearSellerData: (state, action) => {
            state.currentUser = null;
            state.restaurantId = null;
        },
    },
});

export const {setSellerData, setRestaurantId, clearSellerData} = sellerSlice.actions;
export default sellerSlice.reducer;