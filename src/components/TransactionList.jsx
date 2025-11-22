import React from 'react';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
    return (
        <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                {transactions.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No transactions yet.</p>
                ) : (
                    transactions.map(transaction => (
                        <div
                            key={transaction.id}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: 'var(--spacing-sm)',
                                backgroundColor: 'var(--bg-primary)',
                                borderRadius: 'var(--radius-md)',
                                borderLeft: `4px solid ${transaction.type === 'income' ? 'var(--accent-success)' : 'var(--accent-danger)'}`
                            }}
                        >
                            <div>
                                <p style={{ fontWeight: '500' }}>{transaction.text}</p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                    {new Date(transaction.date).toLocaleDateString()}
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                <span style={{
                                    color: transaction.type === 'income' ? 'var(--accent-success)' : 'var(--accent-danger)',
                                    fontWeight: '600'
                                }}>
                                    {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => onDeleteTransaction(transaction.id)}
                                    className="btn-danger"
                                    style={{
                                        padding: '4px 8px',
                                        fontSize: '0.75rem',
                                        borderRadius: 'var(--radius-sm)'
                                    }}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TransactionList;
