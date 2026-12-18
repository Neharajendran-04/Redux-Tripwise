function getWeatherDescription(code) {
  if (code === 0) return 'Clear skies'

  if ([1, 2, 3].includes(code)) {
    return 'Partly cloudy'
  }

  if ([45, 48].includes(code)) {
    return 'Foggy'
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return 'Drizzle'
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return 'Rainy'
  }

  if ([71, 73, 75, 77].includes(code)) {
    return 'Snowy'
  }

  if ([80, 81, 82].includes(code)) {
    return 'Rain showers'
  }

  if ([95, 96, 99].includes(code)) {
    return 'Thunderstorm'
  }

  return 'Weather unavailable'
}

function getWeatherIcon(code) {
  if (code === 0) return '☀️'

  if ([1, 2, 3].includes(code)) {
    return '⛅'
  }

  if ([45, 48].includes(code)) {
    return '🌫️'
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return '🌦️'
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return '🌧️'
  }

  if ([71, 73, 75, 77].includes(code)) {
    return '❄️'
  }

  if ([95, 96, 99].includes(code)) {
    return '⛈️'
  }

  return '🌤️'
}

function WeatherCard({ weather, destination }) {
  if (!weather?.current) {
    return (
      <div className='rounded-[1.5rem] bg-[#172033] p-6 text-white shadow-sm sm:rounded-[2rem] sm:p-8'>
        <p className='text-sm text-white/60'>
          Weather information unavailable.
        </p>
      </div>
    )
  }

  const current = weather.current

  const temperature = Math.round(
    current.temperature_2m
  )

  const humidity =
    current.relative_humidity_2m

  const wind = Math.round(
    current.wind_speed_10m
  )

  const weatherCode =
    current.weather_code

  const description =
    getWeatherDescription(weatherCode)

  const icon =
    getWeatherIcon(weatherCode)

  return (
    <div className='rounded-[1.5rem] bg-[#172033] p-6 text-white shadow-sm sm:rounded-[2rem] sm:p-8'>

      <div className='flex items-start justify-between gap-4'>

        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.18em] text-white/60 sm:text-sm sm:tracking-[0.2em]'>
            Current weather
          </p>

          <h3 className='mt-3 text-2xl font-bold'>
            {destination}
          </h3>
        </div>

        <div className='text-4xl'>
          {icon}
        </div>

      </div>

      <div className='mt-8 flex items-end gap-3'>

        <span className='text-5xl font-bold tracking-tight'>
          {temperature}°
        </span>

        <span className='pb-1 text-sm text-white/65'>
          Celsius
        </span>

      </div>

      <p className='mt-2 text-sm text-white/75'>
        {description}
      </p>

      <div className='mt-8 grid grid-cols-2 gap-3'>

        <div className='rounded-xl bg-white/10 p-4'>
          <p className='text-xs text-white/55'>
            Humidity
          </p>

          <p className='mt-1 text-lg font-semibold'>
            {humidity}%
          </p>
        </div>

        <div className='rounded-xl bg-white/10 p-4'>
          <p className='text-xs text-white/55'>
            Wind
          </p>

          <p className='mt-1 text-lg font-semibold'>
            {wind} km/h
          </p>
        </div>

      </div>

    </div>
  )
}

export default WeatherCard