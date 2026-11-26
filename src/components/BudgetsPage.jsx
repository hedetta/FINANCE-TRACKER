
import { useState, useEffect } from 'react'

const categories = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Health',
  'Other',
]

function BudgetsPage({ transactions }) {
  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('categoryBudgets')
    return saved ? JSON.parse(saved) : {}
  })

  useEffect(() => {
    localStorage.setItem('categoryBudgets', JSON.stringify(budgets))
  }, [budgets])

  function updateBudget(category) {
    const value = prompt(`Enter budget for ${category} in ₽`)

    if (value !== null && value.trim() !== '' && Number(value) > 0) {
      setBudgets((prev) => ({
        ...prev,
        [category]: Number(value),
      }))
    }
  }

  function getSpent(category) {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const totalBudget = Object.values(budgets).reduce(
    (sum, value) => sum + value,
    0
  )

  const totalSpent = categories.reduce(
    (sum, category) => sum + getSpent(category),
    0
  )

  return (
    <section className="budgets-page">

      <div className="welcome">
        <div>
          <p className="eyebrow">YOUR FINANCES</p>
          <h1>Budgets</h1>
          <p className="description">
            Set limits and stay in control of your spending
          </p>
        </div>
      </div>

      <div className="analytics-summary">

        <div className="stat-card balance-card">
          <p>TOTAL BUDGET</p>
          <h2>₽{totalBudget.toLocaleString('ru-RU')}</h2>
          <span>Across all categories</span>
        </div>

        <div className="stat-card">
          <p>TOTAL SPENT</p>
          <h2>₽{totalSpent.toLocaleString('ru-RU')}</h2>
          <span>Current spending</span>
        </div>

        <div className="stat-card">
          <p>REMAINING</p>
          <h2>₽{(totalBudget - totalSpent).toLocaleString('ru-RU')}</h2>
          <span>Available budget</span>
        </div>

      </div>

      <div className="panel category-budgets">
        <div className="panel-heading">
          <h3>Category budgets</h3>
          <span>{categories.length} categories</span>
        </div>

        {categories.map((category) => {
          const spent = getSpent(category)
          const limit = budgets[category] || 0
          const progress = limit > 0
            ? Math.min((spent / limit) * 100, 100)
            : 0

          return (
            <div className="category-budget-item" key={category}>

              <div className="category-budget-heading">
                <div>
                  <strong>{category}</strong>
                  <span>
                    ₽{spent.toLocaleString('ru-RU')} spent
                  </span>
                </div>

                <div className="category-budget-limit">
                  {limit > 0 ? (
                    <>
                      <strong>
                        ₽{limit.toLocaleString('ru-RU')}
                      </strong>
                      <button onClick={() => updateBudget(category)}>
                        Edit
                      </button>
                    </>
                  ) : (
                    <button onClick={() => updateBudget(category)}>
                      + Set limit
                    </button>
                  )}
                </div>
              </div>

              <div className="progress category-budget-progress">
                <div
                  className={spent > limit && limit > 0 ? 'over-budget' : ''}
                  style={{ width: `${progress}%` }}
                />
              </div>

              <small className="budget-status">
                {limit === 0
                  ? 'No limit set'
                  : spent > limit
                    ? `Over budget by ₽${(spent - limit).toLocaleString('ru-RU')}`
                    : `₽${(limit - spent).toLocaleString('ru-RU')} remaining`}
              </small>

            </div>
          )
        })}
      </div>

    </section>
  )
}

export default BudgetsPage
