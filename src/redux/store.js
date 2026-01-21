import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../redux/slice'

import productReducers from '../redux/productSlice'

 const store = configureStore({
    reducer:{
        cart:cartReducer,
        products: productReducers
    }
})

export default store;