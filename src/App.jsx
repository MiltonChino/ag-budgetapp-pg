import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Salary', amount: 5000, type: 'income', date: '2025-11-01' },
    { id: 2, text: 'Rent', amount: 1200, type: 'expense', date: '2025-11-02' },
    { id: 3, text: 'Groceries', amount: 150, type: 'expense', date: '2025-11-03' },
    { id: 4, text: 'Internet', amount: 60, type: 'expense', date: '2025-11-05' },
    { id: 5, text: 'Freelance Project', amount: 800, type: 'income', date: '2025-11-10' },
    { id: 6, text: 'Groceries', amount: 200, type: 'expense', date: '2025-11-12' },
    { id: 7, text: 'Dining Out', amount: 85, type: 'expense', date: '2025-11-15' },
    { id: 8, text: 'Transport', amount: 40, type: 'expense', date: '2025-11-18' },
    { id: 9, text: 'Gym Membership', amount: 50, type: 'expense', date: '2025-11-20' },
    { id: 10, text: 'Utilities', amount: 120, type: 'expense', date: '2025-11-22' },
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');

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
        <div className="tabs">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={activeTab === 'dashboard' ? 'active' : ''}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={activeTab === 'history' ? 'active' : ''}
          >
            History
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <>
            <Dashboard transactions={transactions} />
            <TransactionForm onAddTransaction={addTransaction} />
          </>
        )}

        {activeTab === 'history' && (
          <TransactionList
            transactions={transactions}
            onDeleteTransaction={deleteTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default App;
