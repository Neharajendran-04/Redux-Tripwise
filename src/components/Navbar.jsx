import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className='absolute inset-x-0 top-0 z-20'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-6'>
        <Link
          to='/'
          onClick={closeMenu}
          className='text-2xl font-bold tracking-tight text-white'
        >
          Tripwise
        </Link>

        <div className='hidden items-center gap-8 md:flex'>
          <NavLink
            to='/'
            className='text-sm font-medium text-white/85 transition hover:text-white'
          >
            Home
          </NavLink>

          <Link
            to='/'
            onClick={() => {
              setTimeout(() => {
                document
                  .getElementById('destinations')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }, 0)
            }}
            className='text-sm font-medium text-white/85 transition hover:text-white'
          >
            Explore
          </Link>

          <NavLink
            to='/my-trips'
            className='text-sm font-medium text-white/85 transition hover:text-white'
          >
            My Trips
          </NavLink>

          <NavLink
            to='/saved'
            className='text-sm font-medium text-white/85 transition hover:text-white'
          >
            Saved
          </NavLink>
        </div>

        <button
          type='button'
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          className='flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 md:hidden'
        >
          <span className='text-xl'>
            {isMenuOpen ? '×' : '☰'}
          </span>
        </button>
      </div>

      {isMenuOpen && (
        <div className='mx-4 rounded-2xl border border-white/15 bg-[#172033]/95 p-3 shadow-xl backdrop-blur-md md:hidden'>
          <div className='flex flex-col'>
            <NavLink
              to='/'
              onClick={closeMenu}
              className='rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white'
            >
              Home
            </NavLink>

            <NavLink
              to='/#destinations'
              onClick={closeMenu}
              className='rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white'
            >
              Explore
            </NavLink>

            <NavLink
              to='/my-trips'
              onClick={closeMenu}
              className='rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white'
            >
              My Trips
            </NavLink>

            <NavLink
              to='/saved'
              onClick={closeMenu}
              className='rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white'
            >
              Saved
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar