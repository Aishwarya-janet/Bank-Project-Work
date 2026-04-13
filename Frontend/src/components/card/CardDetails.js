import React from 'react';
import { card } from '../../features/card/cardSlice';
import { useSelector } from 'react-redux';
import TextComponent from '../TextComponent';

const CardDetails = () => {
  const userCard = useSelector(card);

  // ✅ PREVENT CRASH
  if (!userCard) {
    return <p className="text-gray-500">No card found</p>;
  }

  // ✅ SAFE VALUES
  const exp = userCard?.exp || "00/00";

  return (
    <>
      <p className='font-bold text-gray-600 text-sm'>Card Details</p>

      <div className='flex flex-col sm:flex-row sm:flex-wrap'>
        
        <TextComponent
          textProp={{
            tag: `Card Holder's Name`,
            value: userCard.cardHolder || "N/A"
          }}
        />

        <TextComponent
          textProp={{
            tag: `Card Number`,
            value: userCard.cardNumber || "0000 0000 0000 0000"
          }}
        />

        <TextComponent
          textProp={{
            tag: `Issuer`,
            value: `IO BANK`
          }}
        />

        <TextComponent
          textProp={{
            tag: `Card Type`,
            value: `Master Card`
          }}
        />

        <TextComponent
          textProp={{
            tag: `Billing Address`,
            value: '8, Dexter Avenue P.O Box 10035'
          }}
        />

        {/* ✅ FIXED EXP */}
        <TextComponent
          textProp={{
            tag: `Expiration Date`,
            value: exp.substring(0, 2) + "/" + exp.substring(3, 5)
          }}
        />

        <TextComponent
          textProp={{
            tag: `CVV`,
            value: userCard.cvv || "000"
          }}
        />
      </div>
    </>
  );
};

export default CardDetails;