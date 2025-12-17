import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from '../../components/ProductList/ProductSlice'
import cartReducer from "../../components/Cart/CartSlice"
import LoginReducer from '../../components/login/LoginSlice'
import ProductDetailReducer from '../../components/ProductDetail/ProductDetailSlice'
export const store = configureStore({
  reducer: {
   
    productlist:ProductReducer,
    cart:cartReducer,
    login:LoginReducer,
    productdetail:ProductDetailReducer
  },
});
