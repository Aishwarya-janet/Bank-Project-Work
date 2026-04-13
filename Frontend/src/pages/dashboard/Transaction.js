import React from 'react'
import { fetchTransactionsList } from '../../features/transactions/transactionsSlice';
import { useSelector } from 'react-redux'
import SectionContainer from '../../components/SectionContainer'

const Transaction = () => {
  const transactions = useSelector(fetchTransactionsList)

  const TdItem = ({ content, extraStyle }) => {
    return (
      <td className={`flex flex-1 justify-center text-[12px] ${extraStyle || ''}`}>
        {content}
      </td>
    )
  }

  const ThItem = ({ content }) => {
    return (
      <th className='flex justify-center flex-1 text-[12px]'>
        {content}
      </th>
    )
  }

  const TransactionItem = ({ transaction }) => {
    return (
      <tr className='flex w-full justify-between p-2 pl-6 pr-6 border-b'>

        {/* ✅ DATE FIX */}
        <TdItem content={
          transaction.initiated
            ? new Date(transaction.initiated).toLocaleDateString()
            : "N/A"
        } />

        {/* ✅ SAFE DESCRIPTION */}
        <TdItem content={transaction.description || "Transfer"} />

        <TdItem content={`$${transaction.amount}`} />

        <TdItem content={transaction.type} />

        <TdItem content={transaction.status} />

        <TdItem content={
          <button className='text-blue-500 hover:text-blue-900 text-sm'>
            See More
          </button>
        } />

      </tr>
    )
  }

  return (
    <SectionContainer extraStyles={'overflow-x-auto'}>

      <p className='font-bold text-gray-600 text-sm mb-2'>
        Recent Transactions
      </p>

      {/* ✅ EMPTY STATE */}
      {transactions.length === 0 && (
        <p className='text-gray-400 text-sm'>No transactions yet</p>
      )}

      {transactions.length > 0 && (
        <div className='flex flex-col gap-4 w-screen overflow-x-auto sm:w-full'>

          <table className='flex gap-4 flex-col w-full min-w-[500px]'>

            <thead className='flex w-full'>
              <tr className='flex w-full bg-gray-200 p-2 pl-6 pr-6 justify-between rounded-md'>
                <ThItem content={'Date'} />
                <ThItem content={'Description'} />
                <ThItem content={'Amount'} />
                <ThItem content={'Type'} />
                <ThItem content={'Status'} />
                <ThItem content={'Info'} />
              </tr>
            </thead>

            <tbody className='flex w-full flex-col'>
              {transactions.map((tx) => (
                <TransactionItem key={tx.txId} transaction={tx} />
              ))}
            </tbody>

          </table>

        </div>
      )}

    </SectionContainer>
  )
}

export default Transaction