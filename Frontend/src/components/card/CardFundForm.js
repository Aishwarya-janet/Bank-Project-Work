import React, { useEffect, useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { accounts, fetchAccounts } from '../../features/accounts/accountSlice'
import { creditCard, fetchCard, fetchCardStatus, resetCardStatus, card } from '../../features/card/cardSlice'
import { closeSpinner, openSpinner, showSpinner } from '../../features/page/pageSlice'
import Spinner from '../Spinner'

const CardFundForm = ({ setShowFundCardForm }) => {
  const enableSpinner = useSelector(showSpinner)
  const dispatch = useDispatch()
  const accountList = useSelector(accounts)
  const userCard = useSelector(card)

  const [account, setAccount] = useState(null)
  const [amount, setAmount] = useState('')
  const status = useSelector(fetchCardStatus)

  const credit = () => {
    dispatch(openSpinner())

    dispatch(creditCard({
      cardNumber: userCard.cardNumber,
      amount: Number(amount)
    }))

    setTimeout(() => {
      dispatch(fetchCard())
      dispatch(fetchAccounts())
    }, 1000)

    setShowFundCardForm(false)
  }

  useEffect(() => {
    setAccount(accountList.filter(acc => acc.code === "USD")[0])

    if (status === 'SUCCESS') {
      setTimeout(() => {
        dispatch(closeSpinner())
        dispatch(resetCardStatus())
      }, 1000)
    }

    if (status === 'FAILED') {
      dispatch(closeSpinner())
      dispatch(resetCardStatus())
      alert("❌ Card funding failed")
    }

  }, [status, dispatch, accountList])

  return (
    <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 bg-white border rounded-xl absolute right-5 left-5 sm:left-auto mt-12 z-10'>
      {account && (
        <form className='p-2 w-full flex flex-col gap-3 relative'>
          {enableSpinner && <Spinner />}

          <button className='absolute top-1 right-2' onClick={() => setShowFundCardForm(false)} type='button'>
            <FaTimes />
          </button>

          <h1 className='text-lg font-bold'>Fund Your Card</h1>

          <p>Balance: {account.symbol}{account.balance}</p>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder='Enter amount'
            className='border p-2'
          />

          <button onClick={credit} type="button" className='bg-blue-500 p-2 text-white'>
            Fund Card
          </button>
        </form>
      )}
    </section>
  )
}

export default CardFundForm