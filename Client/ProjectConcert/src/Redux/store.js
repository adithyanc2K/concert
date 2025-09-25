import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../Redux/user'
import concertReducer from '../Redux/concert'
export const store = configureStore({
    reducer:{
        auth:userReducer,
        filterValue:concertReducer
    }
})