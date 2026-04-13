import React, { useEffect, useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { card, debitCard, fetchCardStatus, resetCardStatus, fetchCard } from '../../features/card/cardSlice'
import { fetchAccounts } from '../../features/accounts/accountSlice'
import { closeSpinner, openSpinner, showSpinner } from '../../features/page/pageSlice'
import Spinner from '../Spinner'

const CardWithdrawForm = ({ setShowWithdrawForm }) => {
  const dispatch = useDispatch()
  const enableSpinner = useSelector(showSpinner)
  const status = useSelector(fetchCardStatus)
  const userCard = useSelector(card)

  const [amount, setAmount] = useState('')

  const debit = () => {
    if (amount > userCard.balance) {
      alert("❌ Insufficient balance")
      return
    }

    dispatch(openSpinner())

    dispatch(debitCard({
      cardNumber: userCard.cardNumber,
      pin: "1234",
      amount: Number(amount)
    }))

    dispatch(fetchAccounts())
    dispatch(fetchCard())

    setShowWithdrawForm(false)
  }

  useEffect(() => {
    if (status === 'SUCCESS') {
      setTimeout(() => {
        dispatch(closeSpinner())
        dispatch(resetCardStatus())
      }, 1000)
    }

    if (status === 'FAILED') {
      dispatch(closeSpinner())
      dispatch(resetCardStatus())
      alert("❌ Withdraw failed")
    }
  }, [status, dispatch])

  return (
    <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 bg-white border rounded-xl absolute right-5 left-5 sm:left-auto mt-12 z-10'>
      {enableSpinner && <Spinner />}

      <form className='flex flex-col gap-3'>
        <button type='button' onClick={() => setShowWithdrawForm(false)}>
          <FaTimes />
        </button>

        <h1 className='text-lg font-bold'>Withdraw</h1>

        <p>Balance: ${userCard.balance}</p>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder='Enter amount'
          className='border p-2'
        />

        <button onClick={debit} type='button' className='bg-blue-500 p-2 text-white'>
          Withdraw
        </button>
      </form>
    </section>
  )
}

export default CardWithdrawForm