import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import movieService from "./movieService";

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    movies: [],
    movie: {},
    searchedMovies: [],
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
  },

// reducers: {
//   searchFeature:{
//     ...state,
//     state.searchedMovies:
//   }
// },
  extraReducers: (builder) => {
    builder
      // Get all movies
      .addCase(getAllMovies.pending, (state, action) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(getAllMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.movies = action.payload;
        state.isError = false;
        state.message = "";
      })
      .addCase(getAllMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Get single movie
      .addCase(getSingleMovie.pending, (state, action) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false; // Fixed: was state.isLoading = false
      })
      .addCase(getSingleMovie.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.movie = action.payload;
        state.isError = false;
        state.message = "";
      })
      .addCase(getSingleMovie.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Search movies
      .addCase(searchMovies.pending, (state, action) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.movies = action.payload; 
        state.searchedMovies = action.payload; 
        state.isError = false;
        state.message = "";
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { clearSearchResults, resetMovieState } = movieSlice.actions;
export default movieSlice.reducer;

export const getAllMovies = createAsyncThunk(
  "GET/ALL_MOVIES",
  async (_, thunkAPI) => {
    try {
      return await movieService.fetchMovies();
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch product details";
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const getSingleMovie = createAsyncThunk(
  "GET/SINGLE_MOVIE",
  async (id, thunkAPI) => {
    try {
      return movieService.fetchSingleMovie(id);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "failed get movie";
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Search movies
export const searchMovies = createAsyncThunk(
  "USER/SEARCH_MOVIES",
  async (query, thunkAPI) => {
    try {
      return await movieService.findMovies(query);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "Search failed";
      return thunkAPI.rejectWithValue(message);
    }
  }
);
