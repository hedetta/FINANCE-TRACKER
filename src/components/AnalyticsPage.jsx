
import { useState } from 'react'

function AnalyticsPage({ transactions }) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  })

  const colors = [
    '#829b79',
    '#b2c5a7',
    '#d5b98c',
    '#b98d83',
    '#8d9eae',
    '#b5a4c7',
    '#c4c9a0',
    '#d3a6a6',
  ]

  const monthOptions = Array.from({ length: 12 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - index)

    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`

    return {
      key,
      name: date.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    }
  })

  const selectedTransactions = transactions.filter(
    (t) => t.date?.startsWith(selectedMonth)
  )

  const expenses = selectedTransactions.filter(
    (t) => t.type === 'expense'
  )

  const incomes = selectedTransactions.filter(
    (t) => t.type === 'income'
  )

  const totalExpenses = expenses.reduce(
    (sum, t) => sum + Number(t.amount), 0
  )

  const totalIncome = incomes.reduce(
    (sum, t) => sum + Number(t.amount), 0
  )

  const categoryTotals = Object.values(
    expenses.reduce((result, transaction) => {
      const category = transaction.category

      if (!result[category]) {
        result[category] = {
          name: category,
          amount: 0,
        }
      }

      result[category].amount += Number(transaction.amount)
      return result
    }, {})
  ).sort((a, b) => b.amount - a.amount)

  let currentAngle = 0

  const gradientParts = categoryTotals.map((category, index) => {
    const percentage = totalExpenses > 0
      ? (category.amount / totalExpenses) * 100
      : 0

    const start = currentAngle
    currentAngle += percentage * 3.6

    return `${colors[index % colors.length]} ${start}deg ${currentAngle}deg`
  })

  const chartBackground = totalExpenses > 0
    ? `conic-gradient(${gradientParts.join(', ')})`
    : '#e9eee6'

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const key = `${year}-${month}`

    const monthTransactions = transactions.filter(
      (t) => t.date?.startsWith(key)
    )

    return {
      key,
      name: date.toLocaleDateString('en-US', { month: 'short' }),
      income: monthTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + Number(t.amount), 0),
      expense: monthTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + Number(t.amount), 0),
    }
  })

  const maxMonthlyValue = Math.max(
    ...months.map((m) => Math.max(m.income, m.expense)),
    1
  )

  return (
    <section className="analytics-page">

      <div className="welcome">
        <div>
          <p className="eyebrow">YOUR FINANCES</p>
          <h1>Analytics</h1>
          <p className="description">
            Understand where your money goes
          </p>
        </div>
      </div>

      <div className="analytics-month-selector">
        <label htmlFor="analytics-month">Selected period</label>

        <select
          id="analytics-month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {monthOptions.map((month) => (
            <option key={month.key} value={month.key}>
              {month.name}
            </option>
          ))}
        </select>
      </div>

      <div className="analytics-summary">

        <div className="stat-card">
          <p>TOTAL INCOME</p>
          <h2>₽{totalIncome.toLocaleString('ru-RU')}</h2>
          <span>Selected month</span>
        </div>

        <div className="stat-card">
          <p>TOTAL EXPENSES</p>
          <h2>₽{totalExpenses.toLocaleString('ru-RU')}</h2>
          <span>Selected month</span>
        </div>

        <div className="stat-card balance-card">
          <p>NET BALANCE</p>
          <h2>₽{(totalIncome - totalExpenses).toLocaleString('ru-RU')}</h2>
          <span>Income minus expenses</span>
        </div>

      </div>

      <div className="analytics-grid">

        <div className="panel category-panel">
          <div className="panel-heading">
            <h3>Expenses by category</h3>
          </div>

          {categoryTotals.length === 0 ? (
            <p className="empty-state">No expense data for this month</p>
          ) : (
            <div className="category-chart">
              <div
                className="donut-chart"
                style={{ background: chartBackground }}
              >
                <div className="donut-hole">
                  <span>Total spent</span>
                  <strong>₽{totalExpenses.toLocaleString('ru-RU')}</strong>
                </div>
              </div>

              <div className="category-legend">
                {categoryTotals.map((category, index) => (
                  <div className="legend-item" key={category.name}>
                    <div className="legend-name">
                      <span
                        className="legend-dot"
                        style={{
                          background: colors[index % colors.length],
                        }}
                      />
                      <span>{category.name}</span>
                    </div>

                    <strong>
                      ₽{category.amount.toLocaleString('ru-RU')}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="panel monthly-panel">
          <div className="panel-heading">
            <h3>Monthly activity</h3>
          </div>

          <div className="chart-legend">
            <span><i className="income-dot" /> Income</span>
            <span><i className="expense-dot" /> Expenses</span>
          </div>

          <div className="monthly-chart">
            {months.map((month) => (
              <div className="month-column" key={month.key}>
                <div className="month-bars">
                  <div
                    className="month-bar income-bar"
                    style={{
                      height: `${(month.income / maxMonthlyValue) * 140}px`,
                    }}
                    title={`Income: ${month.income} ₽`}
                  />

                  <div
                    className="month-bar expense-bar"
                    style={{
                      height: `${(month.expense / maxMonthlyValue) * 140}px`,
                    }}
                    title={`Expenses: ${month.expense} ₽`}
                  />
                </div>

                <span>{month.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="panel top-categories">
        <div className="panel-heading">
          <h3>Top spending categories</h3>
        </div>

        {categoryTotals.length === 0 ? (
          <p className="empty-state">Add expenses to see your statistics</p>
        ) : (
          categoryTotals.slice(0, 5).map((category, index) => (
            <div className="top-category-item" key={category.name}>
              <div className="top-category-info">
                <span>{index + 1}. {category.name}</span>
                <strong>
                  ₽{category.amount.toLocaleString('ru-RU')}
                </strong>
              </div>

              <div className="category-progress">
                <div
                  style={{
                    width: `${(category.amount / totalExpenses) * 100}%`,
                    background: colors[index % colors.length],
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>

    </section>
  )
}

export default AnalyticsPage
