import { configureStore } from "@reduxjs/toolkit";
import LoginReducer from '../store/Loginslice'
import ProducReducer from '../store/Productslice'
import CategoryReducer from '../store/Categoryslice'
export const store = configureStore({
  reducer: {
    login:LoginReducer,
    products:ProducReducer,
    categories:CategoryReducer
  },
});
