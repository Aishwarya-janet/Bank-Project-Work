import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";
import creditCardImage from "../../img/credit_card.png";

const initialState = {
  card: null,
  transactions: [],
  status: "IDLE",
};

//
// ===================== CREATE CARD =====================
//
export const createCard = createAsyncThunk(
  "card/create",
  async ({ accountNumber, pin }, { rejectWithValue }) => {
    try {
      console.log("🚀 Creating card:", accountNumber, pin);

      const { data } = await api.post("/card/create", {
        accountNumber,
        pin,
      });

      return formatCard(data);
    } catch (err) {
      console.log("❌ CREATE CARD ERROR:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);

//
// ===================== FETCH CARD =====================
//
export const fetchCard = createAsyncThunk(
  "card/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/card");
      return formatCard(data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ===================== CREDIT =====================
export const creditCard = createAsyncThunk(
  "card/credit",
  async ({ cardNumber, amount }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/card/credit", {
        cardNumber,
        amount,
      });
      return data;
    } catch (err) {
      console.log("❌ CREDIT ERROR:", err.response?.data);
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ===================== DEBIT =====================
export const debitCard = createAsyncThunk(
  "card/debit",
  async ({ cardNumber, pin, amount }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/card/debit", {
        cardNumber,
        pin,
        amount,
      });
      return data;
    } catch (err) {
      console.log("❌ DEBIT ERROR:", err.response?.data);
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);
//
// ===================== FORMAT CARD =====================
//
const formatCard = (card) => {
  if (!card) return null;

  return {
    ...card,
    img: creditCardImage,
    exp: card.expiryDate || "00/00",
    cardNumber: card.cardNumber || "0000 0000 0000 0000",
    cvv: card.cvv || "000",
  };
};

//
// ===================== SLICE =====================
//
export const cardSlice = createSlice({
  name: "cards",
  initialState,

  reducers: {
    resetCardStatus: (state) => {
      state.status = "IDLE";
    },
  },

  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createCard.pending, (state) => {
        state.status = "PENDING";
      })
      .addCase(createCard.fulfilled, (state, action) => {
        state.card = action.payload;
        state.status = "SUCCESS";
      })
      .addCase(createCard.rejected, (state) => {
        state.status = "FAILED";
      })

      // FETCH
      .addCase(fetchCard.pending, (state) => {
        state.status = "PENDING";
      })
      .addCase(fetchCard.fulfilled, (state, action) => {
        state.card = action.payload;
        state.status = "SUCCESS";
      })
      .addCase(fetchCard.rejected, (state) => {
        state.card = null;
        state.status = "FAILED";
      })

      // CREDIT
      .addCase(creditCard.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
      })

      // DEBIT
      .addCase(debitCard.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
      });
  },
});

//
// ===================== EXPORTS =====================
//
export const fetchCardStatus = (state) => state.cards.status;
export const card = (state) => state.cards.card;

export const { resetCardStatus } = cardSlice.actions;

export default cardSlice.reducer;