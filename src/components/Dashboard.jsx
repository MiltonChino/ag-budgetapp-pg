import React from 'react';

const Dashboard = ({ transactions }) => {
    const amounts = transactions.map(t => t.type === 'income' ? t.amount : -t.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0)
        .toFixed(2);

    const expense = (transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0) * -1)
        .toFixed(2);

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-xl)'
        }}>
            <div className="card animate-fade-in">
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Total Balance</h4>
                <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>${total}</h2>
            </div>

            <div className="card animate-fade-in" style={{ animationDelay: '0.05s' }}>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Income</h4>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-success)' }}>+${income}</h2>
            </div>

            <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Expense</h4>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-danger)' }}>-${Math.abs(expense).toFixed(2)}</h2>
            </div>
        </div>
    );
};

export default Dashboard;
