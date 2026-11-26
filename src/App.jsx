
import { useState, useEffect } from 'react'
import './App.css'
import TransactionForm from './components/TransactionForm'
import TransactionsPage from './components/TransactionsPage'
import AnalyticsPage from './components/AnalyticsPage'
import BudgetsPage from './components/BudgetsPage'
import GoalsPage from './components/GoalsPage'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions')
    return saved ? JSON.parse(saved) : []
  })

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [activePage, setActivePage] = useState('overview')

  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const saved = localStorage.getItem('monthlyBudget')
    return saved ? Number(saved) : 30000
  })

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('monthlyBudget', monthlyBudget)
  }, [monthlyBudget])

  function handleAddTransaction(transaction) {
    setTransactions((prev) => [transaction, ...prev])
  }

  function handleDeleteTransaction(id) {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    )
  }

  function handleUpdateTransaction(updatedTransaction) {
  setTransactions((prev) =>
    prev.map((transaction) =>
      transaction.id === updatedTransaction.id
        ? updatedTransaction
        : transaction
    )
  )
}

  const now = new Date()
  const currentMonth = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, '0')}`

  const monthlyTransactions = transactions.filter((t) =>
    t.date?.startsWith(currentMonth)
  )

  const totalIncome = monthlyTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = monthlyTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

const totalBalance = totalIncome - totalExpenses

const budgetProgress = monthlyBudget > 0
  ? Math.min((totalExpenses / monthlyBudget) * 100, 100)
  : 0

const remainingBudget = monthlyBudget - totalExpenses

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <span>MINT</span>
        </div>

        <div className="nav-section">
          <p className="nav-label">MENU</p>

          <button
            className={`nav-item ${activePage === 'overview' ? 'active' : ''}`}
            onClick={() => setActivePage('overview')}
          >
            Overview
          </button>

          <button
            className={`nav-item ${activePage === 'transactions' ? 'active' : ''}`}
            onClick={() => setActivePage('transactions')}
          >
            Transactions
          </button>

          <button
            className={`nav-item ${activePage === 'budgets' ? 'active' : ''}`}
            onClick={() => setActivePage('budgets')}
          >
            Budgets
          </button>

          <button
            className={`nav-item ${activePage === 'goals' ? 'active' : ''}`}
            onClick={() => setActivePage('goals')}
          >
            Savings Goals
          </button>

          <button
            className={`nav-item ${activePage === 'analytics' ? 'active' : ''}`}
            onClick={() => setActivePage('analytics')}
          >
            Analytics
          </button>
        </div>

        <div className="sidebar-bottom">
          <p className="nav-label">PERSONAL FINANCE</p>
          <span>Your money. Your clarity.</span>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <span>Personal finance</span>
          <div className="profile">U</div>
        </header>

        {activePage === 'overview' ? (
          <>

            <section className="welcome">
              <div>
                <p className="eyebrow">FINANCIAL OVERVIEW</p>
                <h1>Overview</h1>
                <p className="description">
                  Here's what's happening with your money
                </p>
              </div>

              <button
                className="add-button"
                onClick={() => setIsFormOpen(true)}
              >
                + Add transaction
              </button>
            </section>

            <section className="stats-grid">

              <div className="stat-card balance-card">
                <p>TOTAL BALANCE</p>
                <h2>₽{totalBalance.toFixed(2)}</h2>
                <span>Available balance</span>
              </div>

              <div className="stat-card">
                <p>TOTAL INCOME</p>
                <h2>₽{totalIncome.toFixed(2)}</h2>
                <span>This month</span>
              </div>

              <div className="stat-card">
                <p>TOTAL EXPENSES</p>
                <h2>₽{totalExpenses.toFixed(2)}</h2>
                <span>This month</span>
              </div>

            </section>

            <section className="content-grid">

              <div className="panel">
                <div className="panel-heading">
                  <h3>Recent transactions</h3>
                  <button onClick={() => setActivePage('transactions')}>
                    View all
                  </button>
                </div>

                {transactions.length === 0 ? (
                  <p className="empty-state">
                    Your transactions will appear here
                  </p>
                ) : (
                  <div className="transaction-list">
                    {transactions.slice(0, 5).map((transaction) => (
                      <div className="transaction-item" key={transaction.id}>
                        <div className="transaction-info">
                          <strong>
                            {transaction.description || transaction.category}
                          </strong>
                          <span>
                            {transaction.category} · {transaction.date}
                          </span>
                        </div>

                        <div className="transaction-actions">
                          <strong className={
                            transaction.type === 'income'
                              ? 'income-amount'
                              : 'expense-amount'
                          }>
                            {transaction.type === 'income' ? '+' : '−'}
                            ₽{transaction.amount.toFixed(2)}
                          </strong>

                          <button
                            className="delete-transaction"
                            onClick={() => handleDeleteTransaction(transaction.id)}
                            title="Delete transaction"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <h3>Monthly budget</h3>

                  <button onClick={() => {
                    const value = prompt('Enter your monthly budget in ₽')

                    if (
                      value !== null &&
                      value.trim() !== '' &&
                      Number(value) > 0
                    ) {
                      setMonthlyBudget(Number(value))
                    }
                  }}>
                    Edit budget
                  </button>
                </div>

                <div className="budget-placeholder">
                  <span>Monthly spending</span>

                  <strong>
                    ₽{totalExpenses.toLocaleString('ru-RU')} / ₽{monthlyBudget.toLocaleString('ru-RU')}
                  </strong>

                  <div className="progress">
                    <div style={{ width: `${budgetProgress}%` }} />
                  </div>

                  <small>
                    {remainingBudget >= 0
                      ? `₽${remainingBudget.toLocaleString('ru-RU')} remaining`
                      : `Budget exceeded by ₽${Math.abs(remainingBudget).toLocaleString('ru-RU')}`}
                  </small>
                </div>
              </div>

            </section>

          </>
        ) : activePage === 'transactions' ? (
  <TransactionsPage
  transactions={transactions}
  onDelete={handleDeleteTransaction}
  onUpdate={handleUpdateTransaction}
/>
) : activePage === 'analytics' ? (
  <AnalyticsPage transactions={transactions} />
) : activePage === 'budgets' ? (
  <BudgetsPage transactions={monthlyTransactions} />
) : (
  <GoalsPage />
  
)}

      </main>
      {isFormOpen && (
        <TransactionForm
          onClose={() => setIsFormOpen(false)}
          onAdd={handleAddTransaction}
        />
      )}

    </div>
  )
}

export default App
