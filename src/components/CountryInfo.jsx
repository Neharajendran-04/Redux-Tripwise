function CountryInfo({ destination }) {
  const capital =
    destination?.capitals?.[0]?.name ||
    'Not available'

  const languages =
    destination?.languages?.length
      ? destination.languages
          .map((language) => language.name)
          .join(', ')
      : 'Not available'

  const currencies =
    destination?.currencies?.length
      ? destination.currencies
          .map((currency) => {
            if (currency.symbol) {
              return `${currency.name} (${currency.symbol})`
            }

            return currency.name
          })
          .join(', ')
      : 'Not available'

  const region =
    destination?.region ||
    'Not available'

  return (
    <div className='grid gap-6 sm:grid-cols-2'>

      <div>
        <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
          Capital
        </p>

        <p className='mt-1 text-base font-semibold text-[#172033]'>
          {capital}
        </p>
      </div>

      <div>
        <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
          Language
        </p>

        <p className='mt-1 text-base font-semibold text-[#172033]'>
          {languages}
        </p>
      </div>

      <div>
        <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
          Currency
        </p>

        <p className='mt-1 text-base font-semibold text-[#172033]'>
          {currencies}
        </p>
      </div>

      <div>
        <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
          Region
        </p>

        <p className='mt-1 text-base font-semibold text-[#172033]'>
          {region}
        </p>
      </div>

    </div>
  )
}

export default CountryInfo