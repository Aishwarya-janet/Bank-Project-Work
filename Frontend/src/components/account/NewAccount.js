import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  accounts,
  fetchAccountStatus,
  resetAccountStatus,
  createAccount,
  fetchAccounts
} from '../../features/accounts/accountSlice';
import { FaTimes } from 'react-icons/fa';
import Spinner from '../Spinner';
import { openSpinner, closeSpinner, showSpinner } from '../../features/page/pageSlice';

const NewAccount = ({ setShowForm }) => {
  const dispatch = useDispatch();
  const status = useSelector(fetchAccountStatus);
  const enableSpinner = useSelector(showSpinner);
  const accountsList = useSelector(accounts);

  const [currency, setCurrency] = useState('USD');

  const [accountType, setAccountType] = useState([
    { code: 'USD', symbol: '$', label: 'United States Dollar' },
    { code: 'NGN', symbol: '₦', label: 'Nigerian Naira' },
    { code: 'EUR', symbol: '€', label: 'European Euro' },
    { code: 'GBP', symbol: '£', label: 'British Pounds' },
    { code: 'INR', symbol: '₹', label: 'Indian Rupee' },
    { code: 'CNY', symbol: '¥', label: 'Chinese Yuan' }
  ]);

  const handleSelectChange = (e) => {
    setCurrency(e.target.value);
  };

  // ✅ CREATE ACCOUNT (SAFE VERSION)
  const create = () => {
    const selected = accountType.find(acc => acc.code === currency);

    if (!selected) {
      alert("❌ Invalid currency selected");
      return;
    }

    const accountDetails = {
      code: selected.code,
      symbol: selected.symbol
    };

    console.log("🚀 FINAL DATA:", accountDetails);

    dispatch(openSpinner());
    dispatch(createAccount(accountDetails));
  };

  // ✅ HANDLE RESPONSE + FILTER
  useEffect(() => {
    // SUCCESS
    if (status === 'SUCCESS') {
      setTimeout(() => {
        dispatch(fetchAccounts());
        dispatch(closeSpinner());
        setShowForm(false);
        dispatch(resetAccountStatus());
      }, 1000);
    }

    // FAILED
    if (status === 'FAILED') {
      dispatch(closeSpinner());
      dispatch(resetAccountStatus());
      alert('❌ Account Creation Failed');
    }

    // FILTER EXISTING ACCOUNTS
    if (accountsList && accountsList.length > 0) {
      const existingCodes = accountsList.map(acc => acc.code);

      const filtered = [
        { code: 'USD', symbol: '$', label: 'United States Dollar' },
        { code: 'NGN', symbol: '₦', label: 'Nigerian Naira' },
        { code: 'EUR', symbol: '€', label: 'European Euro' },
        { code: 'GBP', symbol: '£', label: 'British Pounds' },
        { code: 'INR', symbol: '₹', label: 'Indian Rupee' },
        { code: 'CNY', symbol: '¥', label: 'Chinese Yuan' }
      ].filter(acc => !existingCodes.includes(acc.code));

      if (filtered.length > 0) {
        setAccountType(filtered);
        setCurrency(filtered[0].code);
      }
    }

  }, [status, accountsList, dispatch, setShowForm]);

  return (
    <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 bg-white border rounded-xl absolute right-5 left-5 sm:left-auto h-2/5 mt-12'>
      <form className='p-2 w-full flex flex-col justify-between h-full relative'>

        {enableSpinner && <Spinner />}

        <button
          className='absolute top-1 right-2'
          type='button'
          onClick={() => setShowForm(false)}
        >
          <FaTimes />
        </button>

        <div className='flex flex-col gap-4'>
          <label className='font-semibold'>Choose Currency Type</label>

          <select
            className='flex w-full border border-blue-500 p-3 rounded-md focus:border-yellow-400'
            value={currency}
            onChange={handleSelectChange}
          >
            {accountType.map(type => (
              <option key={type.code} value={type.code}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={create}
          className='bg-blue-500 p-2 rounded-xl text-white font-bold mt-2 hover:bg-opacity-90 transition-all'
        >
          Create Bank Account
        </button>

      </form>
    </section>
  );
};

export default NewAccount;