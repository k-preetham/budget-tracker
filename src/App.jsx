import React, { useState, useEffect } from 'react'
import { PlusCircle, Wallet, TrendingDown, TrendingUp, Trash2, PieChart } from 'lucide-react'
import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import CategoryBreakdown from './components/CategoryBreakdown'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('budget-tracker-transactions')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('budget-tracker-transactions', JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions])
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  return (
    <div className="container fade-in">
      <header style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.025em' }}>
          Budget <span style={{ color: 'var(--primary)' }}>Tracker</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Master your finances with clarity</p>
      </header>

      <Summary transactions={transactions} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <section>
          <TransactionForm onAdd={addTransaction} />
          <div style={{ marginTop: '2rem' }}>
            <CategoryBreakdown transactions={transactions} />
          </div>
        </section>
        
        <section>
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </section>
      </div>
    </div>
  )
}

export default App
