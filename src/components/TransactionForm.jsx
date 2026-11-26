
import { useState } from 'react'

function TransactionForm({ onClose, onAdd }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (!amount || Number(amount) <= 0) return

    onAdd({
      id: crypto.randomUUID(),
      type,
      amount: Number(amount),
      category,
      description: description.trim(),
      date,
    })

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form
        className="transaction-modal"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">YOUR FINANCES</p>
            <h2>New transaction</h2>
          </div>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="type-switch">
          <button
            type="button"
            className={type === 'expense' ? 'selected' : ''}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={type === 'income' ? 'selected' : ''}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>

        <label className="field-label">AMOUNT</label>
        <div className="amount-field">
          <span>₽</span>
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <label className="field-label">CATEGORY</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {type === 'expense' ? (
            <>
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Health</option>
              <option>Other</option>
            </>
          ) : (
            <>
              <option>Salary</option>
              <option>Freelance</option>
              <option>Gift</option>
              <option>Other</option>
            </>
          )}
        </select>

        <label className="field-label">DESCRIPTION</label>
        <input
          className="text-field"
          type="text"
          placeholder="What was it for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="field-label">DATE</label>
        <input
          className="text-field"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button className="submit-button" type="submit">
          Add transaction
        </button>
      </form>
    </div>
  )
}

export default TransactionForm
