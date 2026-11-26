
import { useState } from 'react'

function TransactionsPage({ transactions, onDelete, onUpdate }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [editing, setEditing] = useState(null)

  function exportCSV() {
  const headers = ['Description', 'Category', 'Type', 'Amount', 'Date']

  const rows = filteredTransactions.map((t) => [
    t.description || '',
    t.category,
    t.type,
    t.amount,
    t.date,
  ])

  const csvContent = [
    headers,
    ...rows,
  ].map((row) =>
    row.map((value) =>
      `"${String(value ?? '').replace(/"/g, '""')}"`
    ).join(',')
  ).join('\n')

  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'finance-transactions.csv'
  link.click()

  URL.revokeObjectURL(url)
}

  const filteredTransactions = transactions.filter((transaction) => {
  const description = String(transaction.description || '')
  const category = String(transaction.category || '')

  const matchesSearch =
    description.toLowerCase().includes(search.toLowerCase()) ||
    category.toLowerCase().includes(search.toLowerCase())

  const matchesFilter =
    filter === 'all' || transaction.type === filter

  const matchesDateFrom =
    !dateFrom || transaction.date >= dateFrom

  const matchesDateTo =
    !dateTo || transaction.date <= dateTo

  return (
    matchesSearch &&
    matchesFilter &&
    matchesDateFrom &&
    matchesDateTo
  )
})

  function startEditing(transaction) {
    setEditing({ ...transaction })
  }

  function saveEdit(e) {
    e.preventDefault()

    if (!editing.description.trim() || !editing.category.trim()) return
    if (!Number.isFinite(Number(editing.amount)) || Number(editing.amount) <= 0) return

    onUpdate({
      ...editing,
      amount: Number(editing.amount),
    })

    setEditing(null)
  }

  return (
    <section className="transactions-page">
      <div className="welcome">
        <div>
          <p className="eyebrow">YOUR FINANCES</p>
          <h1>Transactions</h1>
          <p className="description">
            Manage and track all your transactions
          </p>
        </div>
      </div>

      {editing && (
        <div className="panel edit-transaction-panel">
          <div className="panel-heading">
            <h3>Edit transaction</h3>
            <button onClick={() => setEditing(null)}>Cancel</button>
          </div>

          <form className="edit-transaction-form" onSubmit={saveEdit}>
            <label>
              Description
              <input
                value={editing.description || ''}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
              />
            </label>

            <label>
              Category
              <input
                value={editing.category || ''}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
              />
            </label>

            <label>
              Amount (₽)
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={editing.amount}
                onChange={(e) =>
                  setEditing({ ...editing, amount: e.target.value })
                }
                required
              />
            </label>

            <label>
              Type
              <select
                value={editing.type}
                onChange={(e) =>
                  setEditing({ ...editing, type: e.target.value })
                }
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>

            <label>
              Date
              <input
                type="date"
                value={editing.date || ''}
                onChange={(e) =>
                  setEditing({ ...editing, date: e.target.value })
                }
                required
              />
            </label>

            <div className="edit-transaction-buttons">
              <button type="submit" className="primary-button">
                Save changes
              </button>
              <button type="button" onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="transactions-toolbar">
  <input
    type="text"
    placeholder="Search transactions..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
  >
    <option value="all">All transactions</option>
    <option value="income">Income</option>
    <option value="expense">Expenses</option>
  </select>

  <input
    type="date"
    value={dateFrom}
    onChange={(e) => setDateFrom(e.target.value)}
    title="From date"
  />

  <input
    type="date"
    value={dateTo}
    onChange={(e) => setDateTo(e.target.value)}
    title="To date"
  />

  <button
    className="reset-filters"
    onClick={() => {
      setSearch('')
      setFilter('all')
      setDateFrom('')
      setDateTo('')
    }}
  >
    Reset
  </button>

  <button
  className="export-csv"
  onClick={exportCSV}
>
  Export CSV
</button>
</div>

      <div className="panel transactions-table">
        <div className="panel-heading">
          <h3>Transaction history</h3>
          <span>{filteredTransactions.length} operations</span>
        </div>

        {filteredTransactions.length === 0 ? (
          <p className="empty-state">No transactions found</p>
        ) : (
          <div className="transaction-list">
            {filteredTransactions.map((transaction) => (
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
                    ₽{Number(transaction.amount).toFixed(2)}
                  </strong>

                  <button
                    className="edit-transaction"
                    onClick={() => startEditing(transaction)}
                    title="Edit transaction"
                  >
                    Edit
                  </button>

                  <button
                    className="delete-transaction"
                    onClick={() => onDelete(transaction.id)}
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
    </section>
  )
}

export default TransactionsPage
