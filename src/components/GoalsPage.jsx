
import { useState, useEffect } from 'react'

function GoalsPage() {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('savingsGoals')
    return saved ? JSON.parse(saved) : []
  })

  const [isAdding, setIsAdding] = useState(false)
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const [savedAmount, setSavedAmount] = useState('')

  useEffect(() => {
    localStorage.setItem('savingsGoals', JSON.stringify(goals))
  }, [goals])

  function addGoal(e) {
    e.preventDefault()

    if (!name.trim() || Number(target) <= 0) return

    const newGoal = {
      id: Date.now(),
      name: name.trim(),
      target: Number(target),
      saved: Number(savedAmount) || 0,
    }

    setGoals((prev) => [...prev, newGoal])
    setName('')
    setTarget('')
    setSavedAmount('')
    setIsAdding(false)
  }

  function addMoney(id) {
    const value = prompt('How much would you like to add?')

    if (value === null || value.trim() === '') return

    const amount = Number(value)
    if (!Number.isFinite(amount) || amount <= 0) return

    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? { ...goal, saved: goal.saved + amount }
          : goal
      )
    )
  }

  function deleteGoal(id) {
    setGoals((prev) => prev.filter((goal) => goal.id !== id))
  }

  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0)
  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0)

  return (
    <section className="goals-page">
      <div className="welcome">
        <div>
          <p className="eyebrow">YOUR FUTURE</p>
          <h1>Savings Goals</h1>
          <p className="description">
            Small steps today, bigger plans tomorrow
          </p>
        </div>

        <button className="primary-button" onClick={() => setIsAdding(true)}>
          + New goal
        </button>
      </div>

      <div className="analytics-summary">
        <div className="stat-card balance-card">
          <p>TOTAL TARGET</p>
          <h2>₽{totalTarget.toLocaleString('ru-RU')}</h2>
          <span>All your goals</span>
        </div>

        <div className="stat-card">
          <p>TOTAL SAVED</p>
          <h2>₽{totalSaved.toLocaleString('ru-RU')}</h2>
          <span>Money set aside</span>
        </div>

        <div className="stat-card">
          <p>GOALS</p>
          <h2>{goals.length}</h2>
          <span>Active goals</span>
        </div>
      </div>

      {isAdding && (
        <div className="panel goal-form-panel">
          <div className="panel-heading">
            <h3>Create a goal</h3>
            <button onClick={() => setIsAdding(false)}>Cancel</button>
          </div>

          <form onSubmit={addGoal} className="goal-form">
            <label>
              Goal name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. New computer"
                required
              />
            </label>

            <label>
              Target amount (₽)
              <input
                type="number"
                min="1"
                step="0.01"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="100000"
                required
              />
            </label>

            <label>
              Already saved (₽)
              <input
                type="number"
                min="0"
                step="0.01"
                value={savedAmount}
                onChange={(e) => setSavedAmount(e.target.value)}
                placeholder="0"
              />
            </label>

            <button className="primary-button" type="submit">
              Create goal
            </button>
          </form>
        </div>
      )}

      {goals.length === 0 ? (
        <div className="panel goals-empty">
          <h3>No goals yet</h3>
          <p>Create your first savings goal and start tracking your progress</p>
        </div>
      ) : (
        <div className="goals-grid">
          {goals.map((goal) => {
            const progress = Math.min(
              (goal.saved / goal.target) * 100,
              100
            )
            const remaining = Math.max(goal.target - goal.saved, 0)

            return (
              <div className="panel goal-card" key={goal.id}>
                <div className="goal-card-top">
                  <div>
                    <p className="eyebrow">SAVINGS GOAL</p>
                    <h3>{goal.name}</h3>
                  </div>

                  <button
                    className="goal-delete"
                    onClick={() => deleteGoal(goal.id)}
                    aria-label={`Delete ${goal.name}`}
                  >
                    ×
                  </button>
                </div>

                <div className="goal-amounts">
                  <strong>
                    ₽{goal.saved.toLocaleString('ru-RU')}
                  </strong>
                  <span>
                    of ₽{goal.target.toLocaleString('ru-RU')}
                  </span>
                </div>

                <div className="progress goal-progress">
                  <div style={{ width: `${progress}%` }} />
                </div>

                <div className="goal-progress-info">
                  <span>{progress.toFixed(0)}% completed</span>
                  <span>
                    {remaining > 0
                      ? `₽${remaining.toLocaleString('ru-RU')} left`
                      : 'Goal reached!'}
                  </span>
                </div>

                <button
                  className="goal-add-money"
                  onClick={() => addMoney(goal.id)}
                >
                  + Add money
                </button>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default GoalsPage
