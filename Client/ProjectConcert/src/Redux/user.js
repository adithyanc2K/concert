import { createSlice } from "@reduxjs/toolkit";

// load user from localStorage (if exists)
const storedUser = localStorage.getItem("user");
const userSlice = createSlice({
    name: "user",
    initialState: {
    user: storedUser ? JSON.parse(storedUser) : null,
    },
    reducers: {
    setUser: (state, action) => {
        state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload)); // save to storage
    },
    removeUser: (state) => {
        state.user = null;
      localStorage.removeItem("user"); // clear storage
    },
    },
});

export const { setUser, removeUser } = userSlice.actions;
export default userSlice.reducer;