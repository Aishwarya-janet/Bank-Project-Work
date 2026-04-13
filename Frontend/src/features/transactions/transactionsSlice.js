import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

const initialState = {
  transactions: [],
  status: "IDLE",
};

//
// ===================== FETCH TRANSACTIONS =====================
//
export const fetchTransactions = createAsyncThunk(
  "transactions/fetch",
  async (pageNumber = 0, { rejectWithValue }) => {
    try {
      const token = sessionStorage.getItem("access_token");

      const { data } = await api.get(
        `/transactions?page=${pageNumber}`,
        {
          Authorization: `Bearer ${token}` // ✅ FIXED
        }
      );

      console.log("Transactions:", data);

      return data;

    } catch (error) {
      console.log("❌ FETCH TRANSACTION ERROR:", error.response?.data);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

//
// ===================== SLICE =====================
//
export const transactionSlice = createSlice({
  name: "transactions",
  initialState,

  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload); // ✅ newest first
      state.status = "SUCCESS";
    }
  },

  extraReducers: (builder) => {
    builder

      // PENDING
      .addCase(fetchTransactions.pending, (state) => {
        state.status = "PENDING";
      })

      // SUCCESS
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload
          .slice()
          .sort((a, b) => new Date(b.initiated) - new Date(a.initiated)); // ✅ latest first

        state.status = "SUCCESS";
      })

      // FAILED
      .addCase(fetchTransactions.rejected, (state, action) => {
        console.error("❌ Error:", action.payload);
        state.status = "FAILED";
      });
  }
});

//
// ===================== EXPORTS =====================
//
export const { addTransaction } = transactionSlice.actions;

export const fetchTransactionsList = (state) =>
  state.transactions.transactions;

export const fetchTransactionStatus = (state) =>
  state.transactions.status;

export default transactionSlice.reducer;