import { Link } from 'react-router-dom'

function formatCategories(categories = []) {
  const ignored = [
    'fee',
    'wheelchair',
    'wheelchair.yes',
    'wheelchair.no',
  ]

  return [
    ...new Set(
      categories
        .filter((category) => !ignored.includes(category))
        .map((category) => {
          const parts = category.split('.')
          const value = parts[parts.length - 1]

          return value
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (letter) => letter.toUpperCase())
        })
    ),
  ].slice(0, 2)
}

function PlaceCard({
  id,
  name,
  category,
  description,
  location,
  openingHours,
  accessible,
  website,
}) {
  const categories = formatCategories(category)

  return (
    <Link
      to={`/place/${id}`}
      className='group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#172033]/8 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#185C4A]/20 hover:shadow-xl sm:p-7'
    >
      <div className='absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#185C4A] via-[#C76B4A] to-[#F1E4CC]' />

      <div className='flex items-start justify-between gap-4'>
        <div className='min-w-0'>
          {categories.length > 0 && (
            <div className='flex flex-wrap gap-2'>
              {categories.map((item) => (
                <span
                  key={item}
                  className='rounded-full bg-[#E8EEF0] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#185C4A]'
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          <h3 className='mt-4 line-clamp-2 text-2xl font-bold leading-tight tracking-tight text-[#172033] transition group-hover:text-[#185C4A]'>
            {name}
          </h3>
        </div>

        <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#172033]/10 bg-[#F3F4F1] text-lg text-[#185C4A] transition duration-300 group-hover:border-[#185C4A] group-hover:bg-[#185C4A] group-hover:text-white'>
          →
        </span>
      </div>

      {description && (
        <p className='mt-5 line-clamp-3 text-sm leading-6 text-[#475569]'>
          {description}
        </p>
      )}

      <div className='mt-6 space-y-3'>
        {location && (
          <div className='flex items-start gap-3 rounded-xl bg-[#F7F8F6] px-4 py-3'>
            <span className='mt-0.5 text-[#C76B4A]'>⌖</span>

            <div className='min-w-0'>
              <p className='text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]'>
                Location
              </p>

              <p className='mt-1 line-clamp-2 text-sm font-medium text-[#475569]'>
                {location}
              </p>
            </div>
          </div>
        )}

        {openingHours && (
          <div className='flex items-start gap-3 rounded-xl bg-[#F7F8F6] px-4 py-3'>
            <span className='mt-0.5 text-[#185C4A]'>◷</span>

            <div className='min-w-0'>
              <p className='text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]'>
                Opening hours
              </p>

              <p className='mt-1 line-clamp-2 text-sm font-medium text-[#475569]'>
                {openingHours}
              </p>
            </div>
          </div>
        )}
      </div>

      {(accessible || website) && (
        <div className='mt-5 flex flex-wrap gap-2'>
          {accessible && (
            <span className='rounded-full border border-[#185C4A]/15 bg-[#E8F2EE] px-3 py-1.5 text-xs font-semibold text-[#185C4A]'>
              ♿ Accessible
            </span>
          )}

          {website && (
            <span className='rounded-full border border-[#C76B4A]/15 bg-[#FBEEE9] px-3 py-1.5 text-xs font-semibold text-[#A94F32]'>
              ↗ Website
            </span>
          )}
        </div>
      )}

      <div className='mt-auto flex items-center justify-between border-t border-[#172033]/8 pt-5'>
        <span className='text-sm font-semibold text-[#172033]'>
          Explore place
        </span>

        <span className='text-xs font-medium text-[#94A3B8] transition group-hover:text-[#185C4A]'>
          View details
        </span>
      </div>
    </Link>
  )
}

export default PlaceCard