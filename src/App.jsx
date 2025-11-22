import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Salary', amount: 5000, type: 'income', date: '2023-10-01' },
    { id: 2, text: 'Rent', amount: 1200, type: 'expense', date: '2023-10-02' },
    { id: 3, text: 'Groceries', amount: 350, type: 'expense', date: '2023-10-05' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <Dashboard transactions={transactions} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--spacing-xl)',
          alignItems: 'start'
        }}>
          <TransactionForm onAddTransaction={addTransaction} />
          <TransactionList
            transactions={transactions}
            onDeleteTransaction={deleteTransaction}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
