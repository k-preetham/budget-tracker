import React from 'react'
import { PieChart } from 'lucide-react'

const CategoryBreakdown = ({ transactions }) => {
  const spendings = transactions.filter(t => t.type === 'spending')
  const totalSpend = spendings.reduce((acc, t) => acc + t.amount, 0)

  const breakdown = spendings.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount
    return acc
  }, {})

  const sortedBreakdown = Object.entries(breakdown)
    .sort(([, a], [, b]) => b - a)

  const formatCurrency = (amt) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amt)
  }

  const colors = [
    '#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
  ]

  return (
    <div style={{ 
      background: 'var(--card-bg)', 
      padding: '2rem', 
      borderRadius: 'var(--radius-lg)', 
      boxShadow: 'var(--shadow-md)',
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <PieChart size={20} color="var(--primary)" />
        Spending Breakdown
      </h2>
      
      {sortedBreakdown.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '1rem 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          No spending data available.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {sortedBreakdown.map(([cat, amount], index) => {
            const percentage = ((amount / totalSpend) * 100).toFixed(1)
            return (
              <div key={cat}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  <span style={{ fontWeight: '600' }}>{cat}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {formatCurrency(amount)} ({percentage}%)
                  </span>
                </div>
                <div style={{ 
                  height: '8px', 
                  background: '#f1f5f9', 
                  borderRadius: '100px', 
                  overflow: 'hidden' 
                }}>
                  <div style={{ 
                    width: `${percentage}%`, 
                    height: '100%', 
                    background: colors[index % colors.length],
                    borderRadius: '100px',
                    transition: 'width 1s ease-out'
                  }} />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CategoryBreakdown
