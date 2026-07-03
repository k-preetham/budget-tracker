import React from 'react'
import { Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react'

const Summary = ({ transactions }) => {
  const earnings = transactions
    .filter(t => t.type === 'earning')
    .reduce((acc, t) => acc + t.amount, 0)
  
  const spendings = transactions
    .filter(t => t.type === 'spending')
    .reduce((acc, t) => acc + t.amount, 0)
  
  const balance = earnings - spendings

  const formatCurrency = (amt) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amt)
  }

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(3, 1fr)', 
      gap: '1.5rem',
      marginBottom: '2rem'
    }}>
      <div className="summary-card" style={{ 
        background: 'var(--card-bg)', 
        padding: '1.5rem', 
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderLeft: '4px solid var(--primary)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <Wallet size={18} />
          <span style={{ fontWeight: '600', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Balance</span>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: '700' }}>{formatCurrency(balance)}</div>
      </div>

      <div className="summary-card" style={{ 
        background: 'var(--card-bg)', 
        padding: '1.5rem', 
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderLeft: '4px solid var(--success)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <ArrowUpCircle size={18} />
          <span style={{ fontWeight: '600', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Earnings</span>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--success)' }}>{formatCurrency(earnings)}</div>
      </div>

      <div className="summary-card" style={{ 
        background: 'var(--card-bg)', 
        padding: '1.5rem', 
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderLeft: '4px solid var(--danger)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <ArrowDownCircle size={18} />
          <span style={{ fontWeight: '600', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Spendings</span>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--danger)' }}>{formatCurrency(spendings)}</div>
      </div>
    </div>
  )
}

export default Summary
