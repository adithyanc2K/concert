import { createSlice } from "@reduxjs/toolkit";

// load user from localStorage (if exists)
const storedConcertFilterValue = localStorage.getItem("sortvalue");
const concertSlice = createSlice({
    name: "filterConcert",
    initialState: {
    sortvalue: storedConcertFilterValue ? JSON.parse(storedConcertFilterValue) : null,
    },
    reducers: {
    setFilterValue: (state, action) => {
        state.sortvalue = action.payload;
      localStorage.setItem("sortvalue", JSON.stringify(action.payload)); // save to storage
    }
    },
});

export const { setFilterValue } = concertSlice.actions;
export default concertSlice.reducer;