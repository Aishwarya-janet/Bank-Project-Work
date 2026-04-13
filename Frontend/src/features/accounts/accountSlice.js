import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

const initialState = {
  accounts: [],
  transactions: [],
  rates: null,
  status: 'IDLE',
  recipientAccount: null
};

//
// ===================== ASYNC THUNKS =====================
//

// ✅ FETCH ACCOUNTS
export const fetchAccounts = createAsyncThunk(
  'accounts/fetch',
  async () => {
    const { data } = await api.get('/accounts');
    return data;
  }
);

// ✅ CREATE ACCOUNT
export const createAccount = createAsyncThunk(
  "accounts/create",
  async (accountDetails) => {
    try {
      const { data } = await api.post('/accounts', accountDetails);
      return data;
    } catch (err) {
      console.log("❌ ERROR:", err.response?.data || err.message);
      throw err;
    }
  }
);

// ✅ TRANSFER FUNDS (ONLY ONE ✅)
export const transferFunds = createAsyncThunk(
  "accounts/transfer",
  async ({ code, recipientAccountNumber, amount }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/accounts/transfer", {
        code,
        recipientAccountNumber,
        amount
      });

      return data;

    } catch (err) {
      console.log("❌ TRANSFER ERROR:", err.response?.data);
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ✅ GET EXCHANGE RATE
export const getExchangeRate = createAsyncThunk(
  "accounts/rates",
  async () => {
    const { data } = await api.get('/accounts/rates');
    return data;
  }
);

// ✅ FIND ACCOUNT HOLDER
export const fetchAccountHolder = createAsyncThunk(
  "accounts/find",
  async (details) => {
    const { data } = await api.post('/accounts/find', details);
    return data;
  }
);

// ✅ CONVERT CURRENCY
export const convertCurrency = createAsyncThunk(
  "accounts/convert",
  async (details) => {
    const { data } = await api.post('/accounts/convert', details);
    return data;
  }
);

//
// ===================== SLICE =====================
//

export const accountsSlice = createSlice({
  name: "accounts",
  initialState,

  reducers: {
    resetAccountStatus: (state) => {
      state.status = 'IDLE';
    },
    resetRecipient: (state) => {
      state.recipientAccount = null;
    }
  },

  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchAccounts.pending, (state) => {
        state.status = 'PENDING';
      })
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.accounts = action.payload;
        state.status = 'SUCCESS';
      })
      .addCase(fetchAccounts.rejected, (state) => {
        state.status = 'FAILED';
      })

      // CREATE
      .addCase(createAccount.pending, (state) => {
        state.status = 'PENDING';
      })
      .addCase(createAccount.fulfilled, (state, action) => {
        state.accounts.push(action.payload);
        state.status = 'SUCCESS';
      })
      .addCase(createAccount.rejected, (state) => {
        state.status = 'FAILED';
      })

      // TRANSFER
      .addCase(transferFunds.pending, (state) => {
        state.status = 'PENDING';
      })
      .addCase(transferFunds.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
        state.status = 'SUCCESS';
      })
      .addCase(transferFunds.rejected, (state) => {
        state.status = 'FAILED';
      })

      // OTHERS
      .addCase(getExchangeRate.fulfilled, (state, action) => {
        state.rates = action.payload;
      })
      .addCase(fetchAccountHolder.fulfilled, (state, action) => {
        state.recipientAccount = action.payload;
      })
      .addCase(convertCurrency.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
      });
  }
});

//
// ===================== EXPORTS =====================
//

export const fetchAccountStatus = (state) => state.accounts.status;
export const accounts = (state) => state.accounts.accounts;
export const fetchRecipient = (state) => state.accounts.recipientAccount;
export const exchangeRates = (state) => state.accounts.rates;

export const { resetAccountStatus, resetRecipient } = accountsSlice.actions;

export default accountsSlice.reducer;