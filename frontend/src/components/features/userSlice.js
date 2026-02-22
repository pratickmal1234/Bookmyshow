import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

const initialState = {
  shows: [],
  loading: false,
  error: null,
  paymentSuccess: false,
  // 🔥 NEW
  singleShow: null,
  bookingLoading: false,
  bookingSuccess: false,

  // NEW
  myBookings: [],
  myBookingLoading: false,
  cancelLoading: false,

  // 🔥 FAVOURITE STATE
  favourites: [],
  favouriteLoading: false,

  totalPages: 1,
  currentPage: 1,



};

// ✅ FETCH SHOWS
// export const fetchShows = createAsyncThunk(
//   "shows/getAll",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get("/user/getShow");
//       return res.data.show;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data);
//     }
//   }
// );
export const fetchShows = createAsyncThunk(
  "shows/getAll",
  async (params, thunkAPI) => {
    try {
      const { page = 1, limit = 6, search = "", sort = "showTime", order = "desc" } = params || {};

      const res = await api.get("/user/getShow", {
        params: { page, limit, search, sort, order },
      });

      return res.data;

    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ MAKE PAYMENT
export const makePayment = createAsyncThunk(
  "payment/make",
  async ({ bookingId, paymentMethod }, thunkAPI) => {
    try {
      const res = await api.post("/user/makePayment", {
        bookingId,
        paymentMethod,
      });
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ FETCH SINGLE SHOW
export const fetchSingleShow = createAsyncThunk(
  "shows/getSingle",
  async (showId, thunkAPI) => {
    try {
      const res = await api.get(`/user/getShow/${showId}`);
      return res.data.show;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ✅ CREATE BOOKING
export const createBooking = createAsyncThunk(
  "booking/create",
  async (bookingData, thunkAPI) => {
    try {
      const res = await api.post("/user/createBooking", bookingData);
      return res.data.booking;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ CANCEL BOOKING
export const cancelBooking = createAsyncThunk(
  "booking/cancel",
  async (bookingId, thunkAPI) => {
    try {
      const res = await api.delete(`/user/cancel/${bookingId}`);

      return bookingId; // return bookingId so we can remove from state
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);



// ✅ GET MY BOOKINGS
export const getMyBookings = createAsyncThunk(
  "booking/myBookings",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/user/myBookings");
      return res.data.bookings;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


// ✅ TOGGLE FAVOURITE
export const toggleFavourite = createAsyncThunk(
  "favourite/toggle",
  async (showId, thunkAPI) => {
    try {
      const res = await api.post(`/user/addFavourite/${showId}`);

      return res.data.favourites;

    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// ✅ GET FAVOURITES
export const getFavourites = createAsyncThunk(
  "favourite/getAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/user/getFavourite");

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetPaymentState: (state) => {
      state.paymentSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // FETCH SHOWS
      .addCase(fetchShows.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // .addCase(fetchShows.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.shows = action.payload;
      // })
      // .addCase(fetchShows.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.shows = action.payload.data;
      //   state.totalPages = action.payload.totalPages;
      //   state.currentPage = action.payload.currentPage;
      // })
      .addCase(fetchShows.fulfilled, (state, action) => {
  state.loading = false;
  state.shows = action.payload?.data || [];
  state.totalPages = action.payload?.totalPages || 1;
  state.currentPage = action.payload?.currentPage || 1;
})


      .addCase(fetchShows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // PAYMENT
      .addCase(makePayment.pending, (state) => {
        state.loading = true;
      })
      .addCase(makePayment.fulfilled, (state) => {
        state.loading = false;
        state.paymentSuccess = true;
      })
      .addCase(makePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // SINGLE SHOW
      .addCase(fetchSingleShow.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSingleShow.fulfilled, (state, action) => {
        state.loading = false;
        state.singleShow = action.payload;
      })
      .addCase(fetchSingleShow.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CREATE BOOKING
      .addCase(createBooking.pending, (state) => {
        state.bookingLoading = true;
      })
      .addCase(createBooking.fulfilled, (state) => {
        state.bookingLoading = false;
        state.bookingSuccess = true;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.bookingLoading = false;
        state.error = action.payload;
      })

      // MY BOOKINGS
      .addCase(getMyBookings.pending, (state) => {
        state.myBookingLoading = true;
      })
      .addCase(getMyBookings.fulfilled, (state, action) => {
        state.myBookingLoading = false;
        state.myBookings = action.payload;
      })
      .addCase(getMyBookings.rejected, (state, action) => {
        state.myBookingLoading = false;
        state.error = action.payload;
      })

      // CANCEL BOOKING
      .addCase(cancelBooking.pending, (state) => {
        state.cancelLoading = true;
      })
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.cancelLoading = false;

        // 🔥 remove cancelled booking from state
        state.myBookings = state.myBookings.filter(
          (booking) => booking._id !== action.payload
        );
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.cancelLoading = false;
        state.error = action.payload;
      })

      // 🔥 TOGGLE FAVOURITE
      .addCase(toggleFavourite.pending, (state) => {
        state.favouriteLoading = true;
      })
      .addCase(toggleFavourite.fulfilled, (state, action) => {
        state.favouriteLoading = false;

        const updatedFavourites = action.payload;

        state.favourites = updatedFavourites.map((id) =>
          typeof id === "object" ? id._id.toString() : id.toString()
        );
      })


      .addCase(toggleFavourite.rejected, (state, action) => {
        state.favouriteLoading = false;
        state.error = action.payload;
      })

      // 🔥 GET FAVOURITES
      .addCase(getFavourites.pending, (state) => {
        state.favouriteLoading = true;
      })
      .addCase(getFavourites.fulfilled, (state, action) => {
        state.favouriteLoading = false;

        state.favourites = action.payload.map(item => item._id.toString());

      })

      .addCase(getFavourites.rejected, (state, action) => {
        state.favouriteLoading = false;
        state.error = action.payload;
      })




  },
});

export const { resetPaymentState } = userSlice.actions;
export default userSlice.reducer;
