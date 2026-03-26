import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  likedItems: JSON.parse(localStorage.getItem("likedItems")) || [],
};

const likedSlice = createSlice({
  name: "liked",
  initialState,
  reducers: {
    setLikedItems: (state, action) => {
      state.likedItems = action.payload;
    },
    toggleLike: (state, action) => {
      const item = action.payload;
      const exists = state.likedItems.find((i) => i.id === item.id);

      if (exists) {
        state.likedItems = state.likedItems.filter((i) => i.id !== item.id);
      } else {
        state.likedItems.push(item);
      }
    },
  },
});

export const { toggleLike, setLikedItems } = likedSlice.actions;
export default likedSlice.reducer;
