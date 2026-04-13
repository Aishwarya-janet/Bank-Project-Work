import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  transferFunds,
  fetchAccountStatus,
  resetAccountStatus,
  fetchAccounts
} from "../../features/accounts/accountSlice";
import { fetchTransactions } from "../../features/transactions/transactionsSlice";

const Transfer = () => {
  const dispatch = useDispatch();
  const status = useSelector(fetchAccountStatus);

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");

  const sendMoney = () => {
    console.log("🔥 Sending:", accountNumber, amount);

    if (!accountNumber || !amount) {
      alert("Fill all fields");
      return;
    }

    dispatch(
      transferFunds({
        code: "USD",
        recipientAccountNumber: Number(accountNumber),
        amount: Number(amount),
      })
    );
  };

  // ✅ IMPORTANT: HANDLE RESPONSE
  useEffect(() => {
    if (status === "SUCCESS") {
      alert("✅ Transfer Successful");

      dispatch(fetchAccounts());       // refresh balance
      dispatch(fetchTransactions(0));  // refresh transactions

      dispatch(resetAccountStatus());
    }

    if (status === "FAILED") {
      alert("❌ Transfer Failed");
      dispatch(resetAccountStatus());
    }
  }, [status, dispatch]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Transfer Money</h2>

      <input
        placeholder="Account Number"
        value={accountNumber}
        onChange={(e) => setAccountNumber(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={sendMoney}>Send</button>
    </div>
  );
};

export default Transfer;