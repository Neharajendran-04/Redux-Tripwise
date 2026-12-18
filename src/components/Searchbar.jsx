import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Searchbar() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()

    const destination = search.trim()

    if (!destination) return

    navigate(`/destination/${destination.toLowerCase()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className='w-full rounded-2xl border border-[#172033]/10 bg-white p-2 shadow-sm'
    >
      <div className='flex flex-col gap-2 sm:flex-row'>

        <div className='flex min-w-0 flex-1 items-center gap-3 px-4'>
          <span className='text-xl text-[#185C4A]'>
            ⌕
          </span>

          <input
            type='text'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder='Where do you want to go?'
            className='w-full bg-transparent py-3 text-sm text-[#172033] outline-none placeholder:text-slate-400'
          />
        </div>

        <button
          type='submit'
          className='rounded-xl bg-[#F1E4CC] px-8 py-3 font-semibold text-[#172033] transition hover:bg-[#E8D6B5]'
        >
          Explore
        </button>

      </div>
    </form>
  )
}

export default Searchbar
