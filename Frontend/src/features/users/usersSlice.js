import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

const initialState = {
  user: JSON.parse(sessionStorage.getItem("user")),
  status: "IDLE",
  error: null,
};

//
// ===================== LOGIN =====================
//
export const authenticateUser = createAsyncThunk(
  "user/authenticate",
  async (userDetails, { rejectWithValue }) => {
    try {
      const response = await api.post("/user/auth", userDetails);

      console.log("Login Response:", response.data);
      console.log("Headers:", response.headers);

      // ✅ SAFE TOKEN EXTRACTION (handles all cases)
      let token =
        response.data?.token ||
        response.headers?.authorization ||
        "";

      if (!token) {
        console.error("❌ Token not found in response");
        return rejectWithValue("Token not found");
      }

      // ✅ REMOVE "Bearer " if exists
      if (token.startsWith("Bearer ")) {
        token = token.replace("Bearer ", "");
      }

      console.log("✅ Final Token Saved:", token);

      // ✅ STORE IN SESSION
      sessionStorage.setItem("access_token", token);
      sessionStorage.setItem("user", JSON.stringify(response.data));

      return response.data;
    } catch (err) {
      const errorMsg =
        err.response?.data || err.message || "Login failed";

      console.log("❌ Login Error:", errorMsg);
      return rejectWithValue(errorMsg);
    }
  }
);

//
// ===================== REGISTER =====================
//
export const registerUser = createAsyncThunk(
  "user/register",
  async (userDetails, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/user/register", userDetails);
      return data;
    } catch (err) {
      const errorMsg =
        err.response?.data || err.message || "Register failed";

      console.log("❌ Register Error:", errorMsg);
      return rejectWithValue(errorMsg);
    }
  }
);

//
// ===================== SLICE =====================
//
export const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    resetStatus: (state) => {
      state.status = "IDLE";
      state.error = null;
    },

    logout: (state) => {
      state.user = null;
      state.status = "IDLE";
      state.error = null;

      // ✅ CLEAR SESSION
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("user");
    },
  },

  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(authenticateUser.pending, (state) => {
        state.status = "PENDING";
        state.error = null;
      })
      .addCase(authenticateUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "SUCCESS";
      })
      .addCase(authenticateUser.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.payload;
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.status = "PENDING";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = "SUCCESS";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.payload;
      });
  },
});

//
// ===================== EXPORTS =====================
//

// SELECTORS
export const fetchedUser = (state) => state.user.user;
export const fetchStatus = (state) => state.user.status;
export const fetchError = (state) => state.user.error;

// ACTIONS
export const { resetStatus, logout } = userSlice.actions;

// REDUCER
export default userSlice.reducer;