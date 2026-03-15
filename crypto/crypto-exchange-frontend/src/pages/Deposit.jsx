import React from 'react';
import { DepositForm } from '../components/deposit/DepositForm';
import '../styles/components/deposit.css';

const Deposit = () => {
  return (
    <main className="main-content">
      <div className="deposit-header">
        <h1 className="page-title">Deposit</h1>
        <p className="page-subtitle">Select the method you want to use to deposit funds to your account.</p>
      </div>

      <DepositForm />
    </main>
  );
};

export default Deposit;
