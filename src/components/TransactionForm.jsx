import React, { useState } from 'react';

const TransactionForm = ({ onAddTransaction }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text || !amount) return;

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            text,
            amount: +amount,
            type,
            date: new Date().toISOString()
        };

        onAddTransaction(newTransaction);
        setText('');
        setAmount('');
    };

    return (
        <div className="card animate-fade-in">
            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>Add New Transaction</h3>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="text">Description</label>
                    <input
                        type="text"
                        id="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="e.g. Grocery Shopping"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="amount">Amount</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        step="0.01"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="type">Type</label>
                    <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Add Transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
