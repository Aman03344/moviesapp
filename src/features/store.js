import { configureStore } from "@reduxjs/toolkit";
import movies from "../features/movieSlice"
const store = configureStore({
  reducer: { movies },
});

export default store;
