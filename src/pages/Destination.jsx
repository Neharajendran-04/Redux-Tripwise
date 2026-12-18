import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WeatherCard from '../components/WeatherCard'
import CountryInfo from '../components/CountryInfo'
import PlaceCard from '../components/PlaceCard'

import { getDestination } from '../redux/slices/destinationSlice'
import { getWeather } from '../redux/slices/weatherSlice'
import { getPlaces } from '../redux/slices/placeSlice'
import { getDestinationImage } from '../redux/slices/imageSlice'

import {
  saveDestination,
  removeSavedDestination,
} from '../redux/slices/savedSlice'

function Destination() {
  const { name } = useParams()
  const dispatch = useDispatch()

  const [placeSearch, setPlaceSearch] = useState('')

  const {
    destination,
    loading: destinationLoading,
    error: destinationError,
  } = useSelector((state) => state.destinationReducer)

  const {
    weather,
    loading: weatherLoading,
  } = useSelector((state) => state.weatherReducer)

  const {
    places,
    loading: placesLoading,
    error: placesError,
  } = useSelector((state) => state.placeReducer)

  const {
    image,
    loading: imageLoading,
  } = useSelector((state) => state.imageReducer)

  const savedDestinations = useSelector(
    (state) => state.savedReducer.destinations
  )

  useEffect(() => {
    if (!name) return

    setPlaceSearch('')
    dispatch(getDestination(name))
  }, [dispatch, name])

  useEffect(() => {
    if (!destination) return

    const latitude = destination.latitude
    const longitude = destination.longitude

    if (
      latitude === undefined ||
      longitude === undefined
    ) {
      return
    }

    dispatch(
      getWeather({
        latitude,
        longitude,
      })
    )

    dispatch(
      getPlaces({
        latitude,
        longitude,
      })
    )

    dispatch(
      getDestinationImage(
        destination.cityName || name
      )
    )
  }, [dispatch, destination, name])

  if (destinationLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-[#F3F4F1]'>
        <div className='text-center'>
          <div className='mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#185C4A]/20 border-t-[#185C4A]' />

          <p className='mt-4 text-sm font-medium text-[#475569]'>
            Loading destination...
          </p>
        </div>
      </div>
    )
  }

  if (destinationError || !destination) {
    return (
      <div className='min-h-screen bg-[#F3F4F1]'>
        <Navbar />

        <div className='flex min-h-[70vh] items-center justify-center px-6'>
          <div className='text-center'>
            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Destination not found
            </p>

            <h1 className='mt-3 text-4xl font-bold text-[#172033]'>
              We couldn't find "{name}"
            </h1>

            <p className='mx-auto mt-4 max-w-md text-[#475569]'>
              Try searching for another destination.
            </p>

            <Link
              to='/'
              className='mt-7 inline-flex rounded-xl bg-[#185C4A] px-6 py-3 font-semibold text-white transition hover:bg-[#124B3C]'
            >
              Back to Home
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    )
  }

  const destinationName =
    destination.cityName || name

  const countryName =
    destination.names?.common ||
    destination.name?.common ||
    ''

  const heroImage =
    image?.imageUrl ||
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=90'

  const destinationId =
    destination.countryCode
      ? `${destination.countryCode}-${destinationName}`
      : destinationName

  const isSaved =
    savedDestinations.some(
      (item) =>
        String(item.id) ===
        String(destinationId)
    )

  const filteredPlaces = places.filter((place) => {
    const properties = place.properties || {}

    const placeName =
      properties.name_international?.en ||
      properties.name ||
      properties.address_line1 ||
      ''

    const categories =
      properties.categories?.join(' ') || ''

    const location =
      properties.suburb ||
      properties.address_line2 ||
      properties.formatted ||
      ''

    const searchableText =
      `${placeName} ${categories} ${location}`.toLowerCase()

    return searchableText.includes(
      placeSearch.trim().toLowerCase()
    )
  })

  const handleToggleSave = () => {
    if (isSaved) {
      dispatch(
        removeSavedDestination(
          destinationId
        )
      )

      return
    }

    dispatch(
      saveDestination({
        id: destinationId,
        name: destinationName,
        country: countryName,
        image: heroImage,
      })
    )
  }

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>
      <section className='relative overflow-hidden bg-[#172033]'>
        <div className='absolute inset-0'>
          {imageLoading ? (
            <div className='h-full w-full bg-[#172033]' />
          ) : (
            <img
              src={heroImage}
              alt={destinationName}
              className='h-full w-full object-cover opacity-40'
            />
          )}
        </div>

        <Navbar />

        <div className='relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:pb-24 md:pt-44'>
          <div className='flex flex-wrap items-center gap-2 text-sm text-white/60'>
            <Link
              to='/'
              className='transition hover:text-white'
            >
              Home
            </Link>

            <span>/</span>

            <span className='text-white/90'>
              {destinationName}
            </span>
          </div>

          <div className='mt-8 max-w-4xl'>
            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-white/60'>
              Explore destination
            </p>

            <h1 className='mt-4 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl'>
              {destinationName}
            </h1>

            <p className='mt-4 text-lg text-white/70 sm:text-xl'>
              {countryName}
            </p>

            <p className='mt-6 max-w-2xl text-base leading-7 text-white/70'>
              Discover essential information, current weather and places
              worth visiting in {destinationName}.
            </p>

            <button
              type='button'
              onClick={handleToggleSave}
              className={`mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                isSaved
                  ? 'bg-[#C76B4A] text-white hover:bg-[#A94F32]'
                  : 'bg-white text-[#172033] hover:bg-[#F7F4EE]'
              }`}
            >
              <span className='text-base'>
                {isSaved ? '♥' : '♡'}
              </span>

              {isSaved
                ? 'Saved destination'
                : 'Save destination'}
            </button>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:py-24'>
        <div className='mb-10'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
            Destination overview
          </p>

          <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
            Everything you need before you go
          </h2>
        </div>

        <div className='grid gap-6 lg:grid-cols-[1fr_380px]'>
          <div className='rounded-[1.5rem] bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8 md:p-10'>
            <div className='mb-8'>
              <p className='text-sm font-semibold text-[#185C4A]'>
                About {destinationName}
              </p>

              <h3 className='mt-2 text-2xl font-bold text-[#172033]'>
                Country information
              </h3>
            </div>

            <CountryInfo
              destination={destination}
            />
          </div>

          {weatherLoading ? (
            <div className='flex min-h-[320px] items-center justify-center rounded-[1.5rem] bg-[#172033] text-white sm:rounded-[2rem]'>
              <div className='text-center'>
                <div className='mx-auto h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-white' />

                <p className='mt-4 text-sm text-white/70'>
                  Loading weather...
                </p>
              </div>
            </div>
          ) : (
            <WeatherCard
              weather={weather}
              destination={destinationName}
            />
          )}
        </div>
      </section>

      <section className='bg-[#E8EEF0] px-5 py-16 sm:px-6 sm:py-20 md:py-24'>
        <div className='mx-auto max-w-7xl'>
          <div className='flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                Discover
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                Places worth visiting
              </h2>

              <p className='mt-3 max-w-2xl text-[#475569]'>
                Explore attractions and points of interest around{' '}
                {destinationName}.
              </p>
            </div>

            {!placesLoading && !placesError && places.length > 0 && (
              <div className='w-full sm:max-w-sm'>
                <div className='flex items-center gap-3 rounded-2xl border border-[#172033]/10 bg-white px-4 py-3 shadow-sm'>
                  <span className='text-lg text-[#185C4A]'>
                    ⌕
                  </span>

                  <input
                    type='text'
                    value={placeSearch}
                    onChange={(event) =>
                      setPlaceSearch(event.target.value)
                    }
                    placeholder={`Search places in ${destinationName}...`}
                    className='w-full bg-transparent text-sm text-[#172033] outline-none placeholder:text-slate-400'
                  />
                </div>
              </div>
            )}
          </div>

          {placesLoading && (
            <div className='mt-10 rounded-[1.5rem] bg-white p-10 text-center shadow-sm sm:rounded-[2rem]'>
              <div className='mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#185C4A]/20 border-t-[#185C4A]' />

              <p className='mt-4 text-sm text-[#475569]'>
                Finding places to visit...
              </p>
            </div>
          )}

          {placesError && (
            <div className='mt-10 rounded-[1.5rem] bg-white p-8 text-center shadow-sm sm:rounded-[2rem]'>
              <p className='font-semibold text-[#172033]'>
                We couldn't load places right now.
              </p>

              <p className='mt-2 text-sm text-[#475569]'>
                {placesError}
              </p>
            </div>
          )}

          {!placesLoading &&
            !placesError &&
            places.length === 0 && (
              <div className='mt-10 rounded-[1.5rem] bg-white p-8 text-center shadow-sm sm:rounded-[2rem]'>
                <p className='font-semibold text-[#172033]'>
                  No places found
                </p>

                <p className='mt-2 text-sm text-[#475569]'>
                  We couldn't find attractions for this destination.
                </p>
              </div>
            )}

          {!placesLoading &&
            !placesError &&
            places.length > 0 &&
            filteredPlaces.length === 0 && (
              <div className='mt-10 rounded-[1.5rem] bg-white p-8 text-center shadow-sm sm:rounded-[2rem]'>
                <p className='font-semibold text-[#172033]'>
                  No matching places
                </p>

                <p className='mt-2 text-sm text-[#475569]'>
                  Try searching for another attraction or place.
                </p>
              </div>
            )}

          {!placesLoading &&
            !placesError &&
            filteredPlaces.length > 0 && (
              <div className='mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {filteredPlaces.map((place) => {
                  const properties =
                    place.properties || {}

                  const placeName =
                    properties.name_international?.en ||
                    properties.name ||
                    properties.address_line1 ||
                    'Interesting place'

                  const placeId =
                    properties.place_id ||
                    place.id

                  const categories =
                    properties.categories || []

                  const description =
                    properties.description || ''

                  const location =
                    properties.suburb ||
                    properties.address_line2 ||
                    properties.formatted ||
                    ''

                  const openingHours =
                    properties.opening_hours || ''

                  const accessible =
                    properties.facilities?.wheelchair === true

                  const website =
                    properties.website || ''

                  return (
                    <PlaceCard
                      key={placeId}
                      id={placeId}
                      name={placeName}
                      category={categories}
                      description={description}
                      location={location}
                      openingHours={openingHours}
                      accessible={accessible}
                      website={website}
                    />
                  )
                })}
              </div>
            )}
        </div>
      </section>

      <section className='px-5 py-16 sm:px-6 sm:py-20 md:py-24'>
        <div className='mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#185C4A] px-6 py-12 text-center sm:px-10 sm:py-16'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-white/60'>
            Plan smarter
          </p>

          <h2 className='mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl'>
            Turn your discoveries into a trip
          </h2>

          <p className='mx-auto mt-4 max-w-xl text-white/70'>
            Save the places you love and organize them into your own
            itinerary.
          </p>

          <Link
            to='/my-trips'
            className='mt-8 inline-flex rounded-xl bg-[#F1E4CC] px-7 py-3 font-semibold text-[#172033] transition hover:bg-[#E8D6B5]'
          >
            View My Trips
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Destination