function Footer() {
  return (
    <footer className='bg-[#172033] text-white'>
      <div className='mx-auto max-w-7xl px-6'>
        <div className='grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]'>
          <div className='max-w-sm'>
            <h2 className='text-2xl font-bold tracking-tight'>
              Tripwise
            </h2>

            <p className='mt-5 text-sm leading-7 text-white/60'>
              Discover destinations, find places worth visiting, and
              organize your next journey in one simple travel planner.
            </p>

            <div className='mt-7 flex items-center gap-2'>
              <span className='h-2 w-2 rounded-full bg-[#C76B4A]' />
              <span className='text-sm text-white/50'>
                Travel smarter. Experience more.
              </span>
            </div>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-white/80'>
              Explore
            </h3>

            <div className='mt-5 space-y-3'>
              <a
                href='/'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                Home
              </a>

              <a
                href='/destination/paris'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                Destinations
              </a>

              <a
                href='/saved'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                Saved
              </a>
            </div>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-white/80'>
              Plan
            </h3>

            <div className='mt-5 space-y-3'>
              <a
                href='/my-trips'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                My Trips
              </a>

              <a
                href='/my-trips'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                Itinerary
              </a>

              <a
                href='/my-trips'
                className='block text-sm text-white/55 transition hover:text-white'
              >
                Budget
              </a>
            </div>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-white/80'>
              Tripwise
            </h3>

            <div className='mt-5 space-y-3'>
              <p className='text-sm text-white/55'>
                Travel intelligence
              </p>

              <p className='text-sm text-white/55'>
                Destination discovery
              </p>

              <p className='text-sm text-white/55'>
                Personal trip planning
              </p>
            </div>
          </div>

        </div>

        <div className='flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between'>

          <p>
            © 2026 Tripwise. All rights reserved.
          </p>

          <p>
            Built for better journeys.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer