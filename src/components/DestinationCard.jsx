import { Link } from 'react-router-dom'

function DestinationCard({ name, country, image }) {
  return (
    <Link
      to={`/destination/${encodeURIComponent(name.toLowerCase())}`}
      className='group block overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl'
    >
      <div className='relative overflow-hidden'>
        <img
          src={image}
          alt={name}
          className='h-72 w-full object-cover transition duration-700 group-hover:scale-105'
        />

        <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent' />

        <div className='absolute bottom-5 left-5'>
          <p className='text-sm font-medium text-white/80'>
            {country}
          </p>

          <h3 className='mt-1 text-2xl font-bold text-white'>
            {name}
          </h3>
        </div>
      </div>

      <div className='flex items-center justify-between px-5 py-4'>
        <span className='text-sm text-[#475569]'>
          Explore destination
        </span>

        <span className='text-lg text-[#164E63] transition group-hover:translate-x-1'>
          →
        </span>
      </div>
    </Link>
  )
}

export default DestinationCard