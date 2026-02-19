import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  movies: [],
  theatres: [],
  screens: [],
  shows: [],
  bookings: [],
  loading: false,
  error: null,
};

//
// ================= FETCH THEATRES =================
//

export const fetchTheatres = createAsyncThunk(
  "admin/fetchTheatres",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "http://localhost:8008/admin/getTheatre",
        { withCredentials: true }
      );
      return res.data.theatre;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

//
// ================= ADD THEATRE =================
//

export const addTheatre = createAsyncThunk(
  "admin/addTheatre",
  async (formData, thunkAPI) => {
    try {
      await axios.post(
        "http://localhost:8008/admin/addTheatre",
        formData,
        { withCredentials: true }
      );

      // 🔥 Auto Refresh
      thunkAPI.dispatch(fetchTheatres());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= DELETE THEATRE =================

export const deleteTheatre = createAsyncThunk(
  "admin/deleteTheatre",
  async (id, thunkAPI) => {
    try {
      await axios.delete(
        `http://localhost:8008/admin/delTheater/${id}`,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchTheatres());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= UPDATE THEATRE =================

export const updateTheatre = createAsyncThunk(
  "admin/updateTheatre",
  async ({ id, formData }, thunkAPI) => {
    try {
      await axios.put(
        `http://localhost:8008/admin/updateTheater/${id}`,
        formData,
        { withCredentials: true }
      );

      // 🔥 Auto Refresh Theatre List
      thunkAPI.dispatch(fetchTheatres());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);




// ================= MOVIE =================
//

// ✅ FETCH MOVIES
export const fetchMovies = createAsyncThunk(
  "admin/fetchMovies",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "http://localhost:8008/admin/getMovie",
        { withCredentials: true }
      );
      return res.data.movies;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ✅ ADD MOVIE
export const addMovie = createAsyncThunk(
  "admin/addMovie",
  async (formData, thunkAPI) => {
    try {
      await axios.post(
        "http://localhost:8008/admin/addMovie",
        formData,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchMovies());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= DELETE MOVIE =================

export const deleteMovie = createAsyncThunk(
  "admin/deleteMovie",
  async (id, thunkAPI) => {
    try {
      await axios.delete(
        `http://localhost:8008/admin/delMovie/${id}`,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchMovies());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ================= UPDATE MOVIE =================

export const updateMovie = createAsyncThunk(
  "admin/updateMovie",
  async ({ id, formData }, thunkAPI) => {
    try {
      await axios.put(
        `http://localhost:8008/admin/updateMovie/${id}`,
        formData,
        { withCredentials: true }
      );

      // 🔥 Auto Refresh Movie List
      thunkAPI.dispatch(fetchMovies());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);



// ================= SCREEN =================

// ✅ FETCH SCREENS
export const fetchScreens = createAsyncThunk(
  "admin/fetchScreens",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "http://localhost:8008/admin/getScreen",
        { withCredentials: true }
      );
      return res.data.screens;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ ADD SCREEN
export const addScreen = createAsyncThunk(
  "admin/addScreen",
  async (formData, thunkAPI) => {
    try {
      await axios.post(
        "http://localhost:8008/admin/addScreen",
        formData,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchScreens());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= DELETE SCREEN =================

export const deleteScreen = createAsyncThunk(
  "admin/deleteScreen",
  async (id, thunkAPI) => {
    try {
      await axios.delete(
        `http://localhost:8008/admin/delScreen/${id}`,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchScreens());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= UPDATE SCREEN =================

export const updateScreen = createAsyncThunk(
  "admin/updateScreen",
  async ({ id, formData }, thunkAPI) => {
    try {
      await axios.put(
        `http://localhost:8008/admin/updateScreen/${id}`,
        formData,
        { withCredentials: true }
      );

      // 🔥 Auto Refresh Screen List
      thunkAPI.dispatch(fetchScreens());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);




// ================= SHOW =================

// ✅ FETCH SHOWS
export const fetchShows = createAsyncThunk(
  "admin/fetchShows",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "http://localhost:8008/admin/getShow",
        { withCredentials: true }
      );
      return res.data.show;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ ADD SHOW
export const addShow = createAsyncThunk(
  "admin/addShow",
  async (formData, thunkAPI) => {
    try {
      await axios.post(
        "http://localhost:8008/admin/addShow",
        formData,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchShows());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const deleteShow = createAsyncThunk(
  "admin/deleteShow",
  async (id, thunkAPI) => {
    try {
      await axios.delete(
        `http://localhost:8008/admin/delShow/${id}`,
        { withCredentials: true }
      );

      // 🔥 AUTO REFRESH
      thunkAPI.dispatch(fetchShows());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ================= UPDATE SHOW =================

export const updateShow = createAsyncThunk(
  "admin/updateShow",
  async ({ id, formData }, thunkAPI) => {
    try {
      await axios.put(
        `http://localhost:8008/admin/updateShow/${id}`,
        formData,
        { withCredentials: true }
      );

      // 🔥 Auto refresh
      thunkAPI.dispatch(fetchShows());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const getAllBookings = createAsyncThunk(
  "admin/getAllBookings",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        "http://localhost:8008/admin/allBookings",
        { withCredentials: true }
      );
      return res.data.bookings;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);


//
// ================= SLICE =================
//

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchTheatres.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTheatres.fulfilled, (state, action) => {
        state.loading = false;
        state.theatres = action.payload;
      })
      .addCase(fetchTheatres.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD
      .addCase(addTheatre.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTheatre.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addTheatre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // ================= DELETE THEATRE =================

      .addCase(deleteTheatre.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteTheatre.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteTheatre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateTheatre.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateTheatre.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateTheatre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })




      // ================= MOVIE =================

      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addMovie.pending, (state) => {
        state.loading = true;
      })
      .addCase(addMovie.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= DELETE MOVIE =================

      .addCase(deleteMovie.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteMovie.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateMovie.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateMovie.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // ================= SCREEN =================

      .addCase(fetchScreens.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchScreens.fulfilled, (state, action) => {
        state.loading = false;
        state.screens = action.payload;
      })
      .addCase(fetchScreens.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addScreen.pending, (state) => {
        state.loading = true;
      })
      .addCase(addScreen.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addScreen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= DELETE SCREEN =================

      .addCase(deleteScreen.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteScreen.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteScreen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(updateScreen.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateScreen.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateScreen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // ================= SHOW =================

      .addCase(fetchShows.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchShows.fulfilled, (state, action) => {
        state.loading = false;
        state.shows = action.payload;   // ✅ IMPORTANT
      })
      .addCase(fetchShows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addShow.pending, (state) => {
        state.loading = true;
      })
      .addCase(addShow.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addShow.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteShow.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteShow.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteShow.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(updateShow.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateShow.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateShow.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(getAllBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(getAllBookings.rejected, (state) => {
        state.loading = false;
      });

  },
});

export default adminSlice.reducer;
