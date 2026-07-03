import React from 'react'
import { Trash2, ShoppingBag, Coffee, Home, Car, Film, Wallet, Briefcase, Minus, Plus } from 'lucide-react'

const getCategoryIcon = (category) => {
  switch (category.toLowerCase()) {
    case 'food': return <Coffee size={18} />
    case 'rent': return <Home size={18} />
    case 'transport': return <Car size={18} />
    case 'entertainment': return <Film size={18} />
    case 'shopping': return <ShoppingBag size={18} />
    case 'salary': return <Briefcase size={18} />
    default: return <Wallet size={18} />
  }
}

const TransactionList = ({ transactions, onDelete }) => {
  const formatCurrency = (amt) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amt)
  }

  return (
    <div style={{ 
      background: 'var(--card-bg)', 
      padding: '2rem', 
      borderRadius: 'var(--radius-lg)', 
      boxShadow: 'var(--shadow-md)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Recent History
        <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-muted)', background: '#f1f5f9', padding: '0.25rem 0.6rem', borderRadius: '100px' }}>
          {transactions.length} items
        </span>
      </h2>
      
      <div style={{ flex: 1, overflowY: 'auto', maxHeight: '500px', paddingRight: '0.5rem' }}>
        {transactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '0.875rem' }}>No transactions yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {transactions.map(t => (
              <div key={t.id} className="transaction-item" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                padding: '1rem', 
                borderRadius: 'var(--radius-md)',
                background: '#f8fafc',
                transition: 'transform 0.2s ease',
                border: '1px solid transparent'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.borderColor = 'transparent'
              }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '12px', 
                  background: t.type === 'earning' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: t.type === 'earning' ? 'var(--success)' : 'var(--danger)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getCategoryIcon(t.category)}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '0.9375rem' }}>{t.description}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {t.category} • {new Date(t.date).toLocaleDateString()}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    fontWeight: '700', 
                    color: t.type === 'earning' ? 'var(--success)' : 'var(--danger)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    {t.type === 'earning' ? <Plus size={12} strokeWidth={3} /> : <Minus size={12} strokeWidth={3} />}
                    {formatCurrency(t.amount)}
                  </div>
                  <button 
                    onClick={() => onDelete(t.id)}
                    style={{ color: '#cbd5e1', marginTop: '0.25rem' }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#cbd5e1'}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TransactionList
