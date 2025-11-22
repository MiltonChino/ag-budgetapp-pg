import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: 'var(--spacing-md) 0',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            marginBottom: 'var(--spacing-xl)'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    BudgetFlow
                </h1>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
