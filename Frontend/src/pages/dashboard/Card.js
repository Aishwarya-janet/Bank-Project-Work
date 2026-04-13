import React, { useEffect, useState } from 'react';
import Transaction from './Transaction';
import CardDetails from '../../components/card/CardDetails';
import CardImage from '../../components/card/CardImage';
import CardFundForm from '../../components/card/CardFundForm';
import CardWithdrawForm from '../../components/card/CardWithdrawForm';
import { useDispatch, useSelector } from 'react-redux';
import CreateCard from '../../components/card/CreateCard';
import {
  card,
  fetchCard,
  fetchCardStatus,
  resetCardStatus
} from '../../features/card/cardSlice';
import Spinner from '../../components/Spinner';
import SectionContainer from '../../components/SectionContainer';

const Card = () => {
  const dispatch = useDispatch();
  const status = useSelector(fetchCardStatus);
  const userCard = useSelector(card);

  const [showFundCardForm, setShowFundCardForm] = useState(false);
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);

  const currentPageStyle =
    showFundCardForm || showWithdrawForm ? 'hidden' : 'flex';

  // ✅ FETCH CARD ONCE
  useEffect(() => {
    if (!userCard) {
      dispatch(fetchCard());
    }
  }, [dispatch, userCard]);

  // ✅ RESET STATUS
  useEffect(() => {
    if (status === 'SUCCESS' || status === 'FAILED') {
      dispatch(resetCardStatus());
    }
  }, [dispatch, status]);

  // ✅ LOADING
  if (status === "PENDING") return <Spinner />;

  // ✅ NO CARD
  if (!userCard) {
    return (
      <SectionContainer extraStyles="flex items-center justify-center">
        <CreateCard />
      </SectionContainer>
    );
  }

  // ✅ CARD UI
  return (
    <>
      {showFundCardForm && (
        <CardFundForm
          userCard={userCard}
          setShowFundCardForm={setShowFundCardForm}
        />
      )}

      {showWithdrawForm && (
        <CardWithdrawForm
          userCard={userCard}
          setShowWithdrawForm={setShowWithdrawForm}
        />
      )}

      <SectionContainer extraStyles={`${currentPageStyle} sm:flex items-center`}>
        {userCard?.img && (
          <CardImage
            userCard={userCard}
            setShowFundCardForm={setShowFundCardForm}
            setShowWithdrawForm={setShowWithdrawForm}
          />
        )}
      </SectionContainer>

      <SectionContainer extraStyles={`${currentPageStyle} sm:flex`}>
        <CardDetails />
      </SectionContainer>

      {!showFundCardForm && !showWithdrawForm && <Transaction />}
    </>
  );
};

export default Card;