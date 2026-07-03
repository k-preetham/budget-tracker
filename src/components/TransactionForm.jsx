import React, { useState } from 'react'
import { PlusCircle } from 'lucide-react'

const CATEGORIES = [
  'Food', 'Rent', 'Transport', 'Entertainment', 'Shopping', 'Utilities', 'Salary', 'Investment', 'Other'
]

const TransactionForm = ({ onAdd }) => {
  const [type, setType] = useState('spending')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!amount || !description) return

    onAdd({
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      description,
      category,
      date: new Date().toISOString()
    })

    setAmount('')
    setDescription('')
    setCategory('Other')
  }

  return (
    <div style={{ 
      background: 'var(--card-bg)', 
      padding: '2rem', 
      borderRadius: 'var(--radius-lg)', 
      boxShadow: 'var(--shadow-md)',
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <PlusCircle size={20} color="var(--primary)" />
        Add Transaction
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
          <button 
            type="button"
            onClick={() => setType('spending')}
            style={{ 
              flex: 1, 
              padding: '0.5rem', 
              borderRadius: 'var(--radius-md)', 
              background: type === 'spending' ? 'var(--card-bg)' : 'transparent',
              boxShadow: type === 'spending' ? 'var(--shadow-sm)' : 'none',
              fontWeight: '600',
              color: type === 'spending' ? 'var(--danger)' : 'var(--text-muted)'
            }}
          >
            Spending
          </button>
          <button 
            type="button"
            onClick={() => setType('earning')}
            style={{ 
              flex: 1, 
              padding: '0.5rem', 
              borderRadius: 'var(--radius-md)', 
              background: type === 'earning' ? 'var(--card-bg)' : 'transparent',
              boxShadow: type === 'earning' ? 'var(--shadow-sm)' : 'none',
              fontWeight: '600',
              color: type === 'earning' ? 'var(--success)' : 'var(--text-muted)'
            }}
          >
            Earning
          </button>
        </div>

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Description</label>
          <input 
            type="text" 
            placeholder="e.g. Groceries, Freelance work" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Amount</label>
            <input 
              type="number" 
              placeholder="0.00" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              step="0.01"
            />
          </div>
          <div>
            <label style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          type="submit"
          style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '1rem', 
            borderRadius: 'var(--radius-md)',
            fontWeight: '700',
            marginTop: '0.5rem',
            fontSize: '1rem'
          }}
          onMouseOver={(e) => e.target.style.background = 'var(--primary-hover)'}
          onMouseOut={(e) => e.target.style.background = 'var(--primary)'}
        >
          Add {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
      </form>
    </div>
  )
}

export default TransactionForm
