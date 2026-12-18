import { Link } from 'react-router-dom'

function TripCard({
  id,
  name,
  destination = 'Paris',
  country = 'France',
  image,
  days = 3,
  places = 5,
}) {
  return (
    <div className='overflow-hidden rounded-[1.5rem] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[2rem]'>

      {/* Image */}
      <div className='relative h-56 overflow-hidden sm:h-64'>

        <img
          src={
            image ||
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85'
          }
          alt={name || destination}
          className='h-full w-full object-cover transition duration-700 hover:scale-105'
        />

        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent' />

        <div className='absolute bottom-5 left-5'>

          <p className='text-sm font-medium text-white/75'>
            {country}
          </p>

          <h2 className='mt-1 text-3xl font-bold tracking-tight text-white'>
            {name || destination}
          </h2>

        </div>

      </div>

      {/* Content */}
      <div className='p-6 sm:p-7'>

        <div className='grid grid-cols-2 gap-3'>

          <div className='rounded-xl bg-[#F3F4F1] p-4'>

            <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
              Duration
            </p>

            <p className='mt-1 text-lg font-semibold text-[#172033]'>
              {days} {days === 1 ? 'day' : 'days'}
            </p>

          </div>

          <div className='rounded-xl bg-[#F3F4F1] p-4'>

            <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
              Places
            </p>

            <p className='mt-1 text-lg font-semibold text-[#172033]'>
              {places}
            </p>

          </div>

        </div>

        <div className='mt-6 flex items-center justify-between gap-4'>

          <div>

            <p className='text-sm font-semibold text-[#172033]'>
              Your itinerary
            </p>

            <p className='mt-1 text-sm text-[#475569]'>
              Organize your places by day.
            </p>

          </div>

          <Link
            to={`/my-trips/${id}`}
            className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#185C4A] text-lg text-white transition hover:bg-[#124B3C]'
            aria-label={`Open ${name || destination} trip`}
          >
            →
          </Link>

        </div>

      </div>

    </div>
  )
}

export default TripCard