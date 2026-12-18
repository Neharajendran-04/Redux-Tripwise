import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import {
  addPlaceToDay,
  createTrip,
} from '../redux/slices/tripSlice'

import {
  savePlace,
  removeSavedPlace,
} from '../redux/slices/savedSlice'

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
        .filter(
          (category) =>
            !ignored.includes(category)
        )
        .map((category) => {
          const parts = category.split('.')
          const value =
            parts[parts.length - 1]

          return value
            .replace(/_/g, ' ')
            .replace(
              /\b\w/g,
              (letter) =>
                letter.toUpperCase()
            )
        })
    ),
  ].slice(0, 2)
}

function PlaceDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const today =
    new Date().toISOString().split('T')[0]

  const [showModal, setShowModal] =
    useState(false)

  const [modalStep, setModalStep] =
    useState('select')

  const [isCreatingTrip, setIsCreatingTrip] =
    useState(false)

  const [pendingTripId, setPendingTripId] =
    useState(null)

  const [selectedTripId, setSelectedTripId] =
    useState('')

  const [selectedDay, setSelectedDay] =
    useState(1)

  const [added, setAdded] =
    useState(false)

  const [tripName, setTripName] =
    useState('')

  const [startDate, setStartDate] =
    useState('')

  const [endDate, setEndDate] =
    useState('')

  const [tripError, setTripError] =
    useState('')

  const { places } = useSelector(
    (state) => state.placeReducer
  )

  const { trips } = useSelector(
    (state) => state.tripReducer
  )

  const savedPlaces = useSelector(
    (state) =>
      state.savedReducer.places
  )

  const destinationData = useSelector(
    (state) =>
      state.destinationReducer.destination
  )

  const destinationImage = useSelector(
    (state) =>
      state.imageReducer.image
  )

  const place = places.find((item) => {
    const properties =
      item.properties || {}

    const placeId =
      properties.place_id ||
      item.id

    return (
      String(placeId) ===
      String(id)
    )
  })

  useEffect(() => {
    if (!pendingTripId) {
      return
    }

    const newlyCreatedTrip =
      trips.find(
        (trip) =>
          String(trip.id) ===
          String(pendingTripId)
      )

    if (!newlyCreatedTrip) {
      return
    }

    const firstDay =
      newlyCreatedTrip.itinerary?.[0]
        ?.day || 1

    setSelectedTripId(
      newlyCreatedTrip.id
    )

    setSelectedDay(firstDay)

    setModalStep('select')

    setIsCreatingTrip(false)

    setPendingTripId(null)

    setTripName('')
    setStartDate('')
    setEndDate('')
  }, [pendingTripId, trips])

  if (!place) {
    return (
      <div className='min-h-screen bg-[#F3F4F1]'>
        <Navbar />

        <div className='flex min-h-[70vh] items-center justify-center px-6'>
          <div className='text-center'>

            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Place not found
            </p>

            <h1 className='mt-3 text-4xl font-bold text-[#172033]'>
              We couldn't find this place
            </h1>

            <p className='mx-auto mt-4 max-w-md text-[#475569]'>
              This place may no longer be available or the
              destination data may have been refreshed.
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

  const properties =
    place.properties || {}

  const placeId =
    properties.place_id ||
    place.id

  const placeName =
    properties.name_international?.en ||
    properties.name ||
    properties.address_line1 ||
    'Interesting place'

  const categories =
    formatCategories(
      properties.categories || []
    )

  const category =
    categories.join(' · ') ||
    'Place to visit'

  const description =
    properties.description ||
    'Discover this place and add it to your travel itinerary.'

  const location =
    properties.suburb ||
    properties.address_line2 ||
    properties.formatted ||
    'Location information unavailable'

  const openingHours =
    properties.opening_hours || ''

  const accessible =
    properties.facilities?.wheelchair ===
    true

  const website =
    properties.website || ''

  const destination =
    destinationData?.cityName ||
    properties.city ||
    properties.county ||
    properties.state ||
    'Your destination'

  const country =
    destinationData?.name?.common ||
    destinationData?.name ||
    properties.country ||
    ''

  const isSaved =
    savedPlaces.some(
      (item) =>
        String(item.id) ===
        String(placeId)
    )

  const matchingTrips =
    trips.filter((trip) => {
      return (
        trip.destination
          ?.trim()
          .toLowerCase() ===
        destination
          .trim()
          .toLowerCase()
      )
    })

  const selectedTrip =
    matchingTrips.find(
      (trip) =>
        String(trip.id) ===
        String(selectedTripId)
    )

  const availableDays =
    selectedTrip?.itinerary || []

  const getDefaultTripName = () => {
    return `${destination} Trip`
  }

  const handleToggleSave = () => {
    if (isSaved) {
      dispatch(
        removeSavedPlace(placeId)
      )

      return
    }

    dispatch(
      savePlace({
        id: placeId,
        name: placeName,
        category:
          properties.categories || [],
        description,
        location,
        openingHours,
        accessible,
        website,
      })
    )
  }

  const handleOpenModal = () => {
    if (added) {
      return
    }

    if (matchingTrips.length > 0) {
      const firstTrip =
        matchingTrips[0]

      setSelectedTripId(
        firstTrip.id
      )

      setSelectedDay(
        firstTrip.itinerary?.[0]
          ?.day || 1
      )

      setIsCreatingTrip(false)
      setPendingTripId(null)
      setModalStep('select')
    } else {
      setTripName(
        getDefaultTripName()
      )

      setStartDate('')
      setEndDate('')
      setTripError('')

      setIsCreatingTrip(true)
      setPendingTripId(null)
      setModalStep('create')
    }

    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setModalStep('select')
    setIsCreatingTrip(false)
    setPendingTripId(null)
    setTripError('')
  }

  const handleTripChange = (
    event
  ) => {
    const tripId =
      event.target.value

    setSelectedTripId(tripId)

    const trip =
      matchingTrips.find(
        (item) =>
          String(item.id) ===
          String(tripId)
      )

    setSelectedDay(
      trip?.itinerary?.[0]
        ?.day || 1
    )
  }

 
  const handleOpenCreateTrip = () => {
    setTripName(
      getDefaultTripName()
    )

    setStartDate('')
    setEndDate('')
    setTripError('')

    setPendingTripId(null)
    setIsCreatingTrip(true)
    setModalStep('create')
  }

  const handleBackToSelect = () => {
    setIsCreatingTrip(false)
    setPendingTripId(null)
    setTripError('')
    setModalStep('select')
  }

  const handleCreateTrip = (
    event
  ) => {
    event.preventDefault()

    const trimmedName =
      tripName.trim()

    if (!trimmedName) {
      setTripError(
        'Please enter a trip name.'
      )
      return
    }

    if (!startDate) {
      setTripError(
        'Please select a start date.'
      )
      return
    }

    if (!endDate) {
      setTripError(
        'Please select an end date.'
      )
      return
    }

    if (endDate < startDate) {
      setTripError(
        'End date cannot be before the start date.'
      )
      return
    }

    const duplicateTrip =
      trips.some(
        (trip) =>
          trip.destination
            ?.trim()
            .toLowerCase() ===
          destination
            .trim()
            .toLowerCase() &&
          trip.name
            ?.trim()
            .toLowerCase() ===
          trimmedName.toLowerCase()
      )

    if (duplicateTrip) {
      setTripError(
        'A trip with this name already exists for this destination.'
      )
      return
    }

    setTripError('')

    const newTripId =
      Date.now().toString()

    setPendingTripId(newTripId)

    dispatch(
      createTrip({
        id: newTripId,
        name: trimmedName,
        destination,
        country,
        image:
          destinationImage?.imageUrl ||
          '',
        startDate,
        endDate,
      })
    )
  }

  const handleAddToTrip = () => {
    if (!selectedTripId) {
      return
    }

    const trip =
      matchingTrips.find(
        (item) =>
          String(item.id) ===
          String(selectedTripId)
      )

    if (!trip) {
      return
    }

    dispatch(
      addPlaceToDay({
        tripId: trip.id,
        day: selectedDay,
        place: {
          id: placeId,
          name: placeName,
          destination,
          category,
          location,
          description,
        },
      })
    )

    setAdded(true)
    setShowModal(false)
  }

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>

      <section className='relative overflow-hidden bg-[#172033]'>

        <div className='absolute inset-0'>
          <div className='h-full w-full bg-[#172033]' />

          <div className='absolute inset-0 bg-gradient-to-b from-[#172033]/80 via-[#172033]/90 to-[#172033]' />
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

            <span className='text-white/70'>
              Explore
            </span>

            <span>/</span>

            <span className='text-white/90'>
              {placeName}
            </span>

          </div>

          <div className='mt-8 max-w-4xl'>

            <div className='flex flex-wrap gap-2'>

              {categories.map(
                (item) => (
                  <span
                    key={item}
                    className='inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm'
                  >
                    {item}
                  </span>
                )
              )}

            </div>

            <h1 className='mt-5 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl'>
              {placeName}
            </h1>

            <p className='mt-4 text-lg text-white/70 sm:text-xl'>
              {destination}
            </p>

          </div>

        </div>

      </section>

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:py-24'>

        <div className='grid gap-8 lg:grid-cols-[1fr_360px]'>

          <div className='rounded-[1.5rem] bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8 md:p-10'>

            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
              About this place
            </p>

            <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033]'>
              Discover {placeName}
            </h2>

            <p className='mt-6 max-w-3xl text-base leading-8 text-[#475569]'>
              {description}
            </p>

            <div className='mt-10 grid gap-4 sm:grid-cols-2'>

              <div className='rounded-2xl bg-[#F3F4F1] p-5'>

                <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
                  Category
                </p>

                <p className='mt-2 font-semibold text-[#172033]'>
                  {category}
                </p>

              </div>

              <div className='rounded-2xl bg-[#F3F4F1] p-5'>

                <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
                  Location
                </p>

                <p className='mt-2 font-semibold text-[#172033]'>
                  {location}
                </p>

              </div>

              {openingHours && (
                <div className='rounded-2xl bg-[#F3F4F1] p-5'>

                  <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
                    Opening hours
                  </p>

                  <p className='mt-2 font-semibold text-[#172033]'>
                    {openingHours}
                  </p>

                </div>
              )}

              {accessible && (
                <div className='rounded-2xl bg-[#E8F2EE] p-5'>

                  <p className='text-xs font-medium uppercase tracking-wide text-[#185C4A]'>
                    Accessibility
                  </p>

                  <p className='mt-2 font-semibold text-[#185C4A]'>
                    Wheelchair accessible
                  </p>

                </div>
              )}

            </div>

            {website && (
              <div className='mt-8 border-t border-[#172033]/8 pt-8'>

                <a
                  href={website}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex rounded-xl border border-[#185C4A]/15 bg-[#E8F2EE] px-5 py-3 text-sm font-semibold text-[#185C4A] transition hover:bg-[#DCEBE4]'
                >
                  Visit official website ↗
                </a>

              </div>
            )}

          </div>

          <aside className='h-fit rounded-[1.5rem] bg-[#172033] p-6 text-white shadow-sm sm:rounded-[2rem] sm:p-8 lg:sticky lg:top-8'>

            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-white/50'>
              Plan your visit
            </p>

            <h2 className='mt-3 text-2xl font-bold'>
              {isSaved
                ? 'Saved for later'
                : 'Save this place'}
            </h2>

            <p className='mt-4 text-sm leading-6 text-white/65'>
              {isSaved
                ? 'This place is in your saved collection. You can also add it to a trip whenever you are ready.'
                : 'Keep this place in your collection if you are interested but not ready to add it to a trip yet.'}
            </p>

            <button
              type='button'
              onClick={
                handleToggleSave
              }
              className={`mt-7 w-full rounded-xl px-5 py-3.5 font-semibold transition ${isSaved
                  ? 'bg-[#FBEEE9] text-[#A94F32] hover:bg-[#F8E3DB]'
                  : 'border border-white/15 bg-white/10 text-white hover:bg-white/15'
                }`}
            >
              {isSaved
                ? '♥ Saved'
                : '♡ Save place'}
            </button>
            <button
              type='button'
              onClick={handleOpenModal}
              disabled={added}
              className={`mt-3 w-full rounded-xl px-5 py-3.5 font-semibold transition ${added
                  ? 'cursor-default bg-[#E8F2EE] text-[#185C4A]'
                  : 'bg-[#F1E4CC] text-[#172033] hover:bg-[#E8D6B5]'
                }`}
            >
              {added
                ? '✓ Added to Trip'
                : '+ Add to Trip'}
            </button>

          </aside>

        </div>

      </section>

      <section className='px-5 pb-16 sm:px-6 sm:pb-20'>

        <div className='mx-auto max-w-7xl'>

          <Link
            to='/'
            className='inline-flex items-center gap-2 text-sm font-semibold text-[#185C4A] transition hover:text-[#C76B4A]'
          >
            ← Back to Home
          </Link>

        </div>

      </section>

      {showModal && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/60 px-5 py-6 backdrop-blur-sm'
          onClick={
            handleCloseModal
          }
        >

          <div
            className='max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[1.5rem] bg-white p-6 shadow-2xl sm:rounded-[2rem] sm:p-8'
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {modalStep === 'create' ? (
              <>

                <div className='flex items-start justify-between gap-4'>

                  <div>

                    <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
                      New trip
                    </p>

                    <h2 className='mt-2 text-2xl font-bold tracking-tight text-[#172033]'>
                      Create your {destination} trip
                    </h2>

                  </div>

                  <button
                    type='button'
                    onClick={
                      handleCloseModal
                    }
                    className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F1] text-lg text-[#475569] transition hover:bg-[#E8EEF0] hover:text-[#172033]'
                    aria-label='Close'
                  >
                    ×
                  </button>

                </div>

                <p className='mt-4 text-sm leading-6 text-[#475569]'>
                  Your destination is already selected. Just give
                  your trip a name and choose your dates.
                </p>

                <form
                  onSubmit={
                    handleCreateTrip
                  }
                  className='mt-7 space-y-5'
                >

                  <div>

                    <label
                      htmlFor='tripName'
                      className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                    >
                      Trip name
                    </label>

                    <input
                      id='tripName'
                      type='text'
                      value={tripName}
                      onChange={(event) => {
                        setTripName(
                          event.target.value
                        )
                        setTripError('')
                      }}
                      placeholder={`${destination} Trip`}
                      className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#172033] outline-none transition placeholder:text-slate-400 focus:border-[#185C4A] focus:ring-2 focus:ring-[#185C4A]/10'
                    />

                  </div>

                  <div>

                    <label
                      htmlFor='destination'
                      className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                    >
                      Destination
                    </label>

                    <input
                      id='destination'
                      type='text'
                      value={destination}
                      readOnly
                      className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-[#F3F4F1] px-4 py-3.5 text-sm font-medium text-[#172033] outline-none'
                    />

                    {country && (
                      <p className='mt-2 text-xs text-[#94A3B8]'>
                        {country}
                      </p>
                    )}

                  </div>

                  <div>

                    <label
                      htmlFor='startDate'
                      className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                    >
                      Start date
                    </label>

                    <input
                      id='startDate'
                      type='date'
                      min={today}
                      value={startDate}
                      onChange={(event) => {
                        setStartDate(event.target.value)
                        setTripError('')
                      }}
                      className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#172033] outline-none transition focus:border-[#185C4A] focus:ring-2 focus:ring-[#185C4A]/10'
                    />

                  </div>

                  <div>

                    <label
                      htmlFor='endDate'
                      className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                    >
                      End date
                    </label>

                    <input
                      id='endDate'
                      type='date'
                      min={startDate || today}
                      value={endDate}
                      onChange={(event) => {
                        setEndDate(event.target.value)
                        setTripError('')
                      }}
                      className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#172033] outline-none transition focus:border-[#185C4A] focus:ring-2 focus:ring-[#185C4A]/10'
                    />

                  </div>

                  {tripError && (
                    <p className='rounded-xl bg-[#FBEEE9] px-4 py-3 text-sm font-medium text-[#A94F32]'>
                      {tripError}
                    </p>
                  )}

                  <div className='flex gap-3 pt-2'>

                    <button
                      type='button'
                      onClick={
                        handleBackToSelect
                      }
                      className='flex-1 rounded-xl border border-[#172033]/10 bg-white px-5 py-3.5 text-sm font-semibold text-[#475569] transition hover:bg-[#F3F4F1]'
                    >
                      Back
                    </button>

                    <button
                      type='submit'
                      disabled={
                        !tripName.trim() ||
                        !startDate ||
                        !endDate
                      }
                      className='flex-1 rounded-xl bg-[#185C4A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#124B3C] disabled:cursor-not-allowed disabled:opacity-50'
                    >
                      Create Trip
                    </button>

                  </div>

                </form>

              </>

            ) : (

              <>

                <div className='flex items-start justify-between gap-4'>

                  <div>

                    <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
                      Add to trip
                    </p>

                    <h2 className='mt-2 text-2xl font-bold tracking-tight text-[#172033]'>
                      Plan your visit
                    </h2>

                  </div>

                  <button
                    type='button'
                    onClick={
                      handleCloseModal
                    }
                    className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F1] text-lg text-[#475569] transition hover:bg-[#E8EEF0] hover:text-[#172033]'
                    aria-label='Close'
                  >
                    ×
                  </button>

                </div>

                <p className='mt-4 text-sm leading-6 text-[#475569]'>
                  Choose which trip and which day you want to
                  visit this place.
                </p>

                <div className='mt-6 rounded-2xl bg-[#F3F4F1] p-5'>

                  <p className='text-xs font-medium uppercase tracking-wide text-[#94A3B8]'>
                    Place
                  </p>

                  <p className='mt-2 text-lg font-bold text-[#172033]'>
                    {placeName}
                  </p>

                  <p className='mt-1 text-sm text-[#475569]'>
                    {destination}
                  </p>

                </div>

                {matchingTrips.length > 0 ? (
                  <>

                    <div className='mt-7'>

                      <label
                        htmlFor='trip'
                        className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                      >
                        01 — Choose a trip
                      </label>

                      <select
                        id='trip'
                        value={
                          selectedTripId
                        }
                        onChange={
                          handleTripChange
                        }
                        className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#172033] outline-none transition focus:border-[#185C4A] focus:ring-2 focus:ring-[#185C4A]/10'
                      >

                        {matchingTrips.map(
                          (trip) => (
                            <option
                              key={trip.id}
                              value={trip.id}
                            >
                              {trip.name ||
                                `${trip.destination} Trip`}
                            </option>
                          )
                        )}

                      </select>

                    </div>

                    <div className='mt-5'>

                      <label
                        htmlFor='day'
                        className='text-xs font-bold uppercase tracking-[0.12em] text-[#94A3B8]'
                      >
                        02 — Choose a day
                      </label>

                      <select
                        id='day'
                        value={selectedDay}
                        onChange={(event) =>
                          setSelectedDay(
                            Number(
                              event.target.value
                            )
                          )
                        }
                        className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#172033] outline-none transition focus:border-[#185C4A] focus:ring-2 focus:ring-[#185C4A]/10'
                      >

                        {availableDays.map(
                          (day) => (
                            <option
                              key={day.day}
                              value={day.day}
                            >
                              Day {day.day} — {day.date}
                            </option>
                          )
                        )}

                      </select>

                    </div>

                    <div className='mt-5 rounded-2xl border border-[#185C4A]/10 bg-[#E8F2EE] p-4'>

                      <p className='text-xs font-semibold uppercase tracking-wide text-[#185C4A]'>
                        Your selection
                      </p>

                      <p className='mt-2 text-sm text-[#475569]'>

                        <span className='font-semibold text-[#172033]'>
                          {placeName}
                        </span>

                        {' '}will be added to{' '}

                        <span className='font-semibold text-[#172033]'>
                          {selectedTrip?.name ||
                            `${selectedTrip?.destination || destination} Trip`}
                        </span>

                        {' '}—{' '}

                        <span className='font-semibold text-[#172033]'>

                          Day {selectedDay}

                          {availableDays.find(
                            (day) =>
                              day.day ===
                              selectedDay
                          )?.date
                            ? ` — ${availableDays.find(
                              (day) =>
                                day.day ===
                                selectedDay
                            ).date
                            }`
                            : ''}

                        </span>

                      </p>

                    </div>
                    <button
                      type='button'
                      onClick={
                        handleAddToTrip
                      }
                      className='mt-6 w-full rounded-xl bg-[#185C4A] px-5 py-3.5 font-semibold text-white transition hover:bg-[#124B3C]'
                    >
                      + Add to Day {selectedDay}
                    </button>

                    <button
                      type='button'
                      onClick={
                        handleOpenCreateTrip
                      }
                      className='mt-3 w-full rounded-xl border border-[#172033]/10 bg-white px-5 py-3.5 text-sm font-semibold text-[#475569] transition hover:bg-[#F3F4F1]'
                    >
                      + Create another {destination} trip
                    </button>

                  </>

                ) : (

                  <>

                    <div className='mt-7 rounded-2xl border border-[#C76B4A]/15 bg-[#FBEEE9] p-5'>

                      <p className='text-xs font-bold uppercase tracking-[0.12em] text-[#A94F32]'>
                        No {destination} trip yet
                      </p>

                      <p className='mt-2 font-semibold text-[#172033]'>
                        Create a trip for {destination}.
                      </p>

                      <p className='mt-2 text-sm leading-6 text-[#475569]'>
                        Once you create it, we'll let you choose
                        which day to add {placeName} to.
                      </p>

                    </div>

                    <button
                      type='button'
                      onClick={
                        handleOpenCreateTrip
                      }
                      className='mt-6 w-full rounded-xl bg-[#185C4A] px-5 py-3.5 font-semibold text-white transition hover:bg-[#124B3C]'
                    >
                      + Create {destination} Trip
                    </button>

                  </>

                )}

              </>

            )}

          </div>

        </div>
      )}

      <Footer />

    </div>
  )
}

export default PlaceDetails
