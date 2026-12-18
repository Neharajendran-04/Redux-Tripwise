import { useDispatch } from 'react-redux'

import { updateBudget } from '../redux/slices/tripSlice'

function BudgetCalculator({ tripId, budget }) {
  const dispatch = useDispatch()

  const expenses = {
    accommodation: budget?.accommodation || 0,
    food: budget?.food || 0,
    transport: budget?.transport || 0,
    activities: budget?.activities || 0,
    other: budget?.other || 0,
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    dispatch(
      updateBudget({
        tripId,
        category: name,
        amount: value,
      })
    )
  }

  const total = Object.values(expenses).reduce(
    (sum, value) => sum + (Number(value) || 0),
    0
  )

  const expenseFields = [
    {
      name: 'accommodation',
      label: 'Accommodation',
      placeholder: '0',
    },
    {
      name: 'food',
      label: 'Food',
      placeholder: '0',
    },
    {
      name: 'transport',
      label: 'Transport',
      placeholder: '0',
    },
    {
      name: 'activities',
      label: 'Activities',
      placeholder: '0',
    },
    {
      name: 'other',
      label: 'Other',
      placeholder: '0',
    },
  ]

  return (
    <div className='rounded-[1.5rem] bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8'>

      {/* Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>

        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
            Trip budget
          </p>

          <h2 className='mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl'>
            Estimate your expenses
          </h2>

          <p className='mt-2 max-w-xl text-sm leading-6 text-[#475569]'>
            Keep track of your expected spending before and during your trip.
          </p>
        </div>

        {/* Total */}
        <div className='rounded-2xl bg-[#172033] px-5 py-4 text-white sm:min-w-[150px]'>
          <p className='text-xs font-medium uppercase tracking-wide text-white/50'>
            Estimated total
          </p>

          <p className='mt-1 text-2xl font-bold'>
            €{total.toLocaleString()}
          </p>
        </div>

      </div>

      {/* Expense fields */}
      <div className='mt-8 grid gap-4 sm:grid-cols-2'>

        {expenseFields.map((field) => (
          <label
            key={field.name}
            className='block'
          >
            <span className='text-sm font-semibold text-[#172033]'>
              {field.label}
            </span>

            <div className='mt-2 flex items-center overflow-hidden rounded-xl border border-[#172033]/10 bg-[#F8F9F7] transition focus-within:border-[#185C4A]/40 focus-within:ring-2 focus-within:ring-[#185C4A]/10'>

              <span className='pl-4 text-sm font-medium text-[#94A3B8]'>
                €
              </span>

              <input
                type='number'
                min='0'
                name={field.name}
                value={expenses[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className='w-full bg-transparent px-3 py-3.5 text-sm font-medium text-[#172033] outline-none placeholder:text-[#CBD5E1]'
              />

            </div>
          </label>
        ))}

      </div>

      {/* Summary */}
      <div className='mt-8 border-t border-[#172033]/10 pt-6'>

        <div className='flex items-center justify-between'>

          <div>
            <p className='text-sm font-semibold text-[#172033]'>
              Total estimated budget
            </p>

            <p className='mt-1 text-xs text-[#475569]'>
              Based on the expenses entered above.
            </p>
          </div>

          <p className='text-2xl font-bold text-[#185C4A]'>
            €{total.toLocaleString()}
          </p>

        </div>

      </div>

    </div>
  )
}

export default BudgetCalculator