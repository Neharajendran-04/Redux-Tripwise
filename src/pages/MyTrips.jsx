import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TripCard from '../components/TripCard'

import {
  deleteTrip,
  updateTrip,
} from '../redux/slices/tripSlice'

function MyTrips() {
  const dispatch = useDispatch()

  const trips = useSelector(
    (state) => state.tripReducer.trips
  )

  const [editingTrip, setEditingTrip] =
    useState(null)

  const [tripName, setTripName] =
    useState('')

  const [startDate, setStartDate] =
    useState('')

  const [endDate, setEndDate] =
    useState('')

  const [editError, setEditError] =
    useState('')

  const today =
    new Date().toISOString().split('T')[0]

  const handleDeleteTrip = (
    tripId,
    tripName
  ) => {
    const shouldDelete =
      window.confirm(
        `Are you sure you want to delete "${tripName}"?`
      )

    if (!shouldDelete) {
      return
    }

    dispatch(deleteTrip(tripId))
  }

  const handleOpenEditTrip = (
    trip
  ) => {
    setEditingTrip(trip)

    setTripName(
      trip.name || ''
    )

    setStartDate(
      trip.startDate || ''
    )

    setEndDate(
      trip.endDate || ''
    )

    setEditError('')
  }

  const handleCloseEditTrip = () => {
    setEditingTrip(null)
    setTripName('')
    setStartDate('')
    setEndDate('')
    setEditError('')
  }

  const handleSaveEditTrip = (
    event
  ) => {
    event.preventDefault()

    if (!tripName.trim()) {
      setEditError(
        'Please enter a trip name.'
      )
      return
    }

    if (!startDate || !endDate) {
      setEditError(
        'Please select both a start date and an end date.'
      )
      return
    }

    if (startDate < today) {
      setEditError(
        'Start date cannot be in the past.'
      )
      return
    }

    if (endDate < startDate) {
      setEditError(
        'End date cannot be before the start date.'
      )
      return
    }

    const oldItinerary =
      editingTrip.itinerary || []

    const start =
      new Date(
        `${startDate}T00:00:00`
      )

    const end =
      new Date(
        `${endDate}T00:00:00`
      )

    const totalDays =
      Math.floor(
        (end - start) /
          (1000 * 60 * 60 * 24)
      ) + 1

    const removedDays =
      oldItinerary.filter(
        (day) =>
          day.day > totalDays &&
          day.places?.length > 0
      )

    if (removedDays.length > 0) {
      setEditError(
        'Some places are planned on days that would be removed. Move or remove those places before shortening the trip.'
      )
      return
    }

    dispatch(
      updateTrip({
        tripId: editingTrip.id,
        name: tripName,
        startDate,
        endDate,
      })
    )

    handleCloseEditTrip()
  }

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>

      <section className='bg-[#172033]'>
        <Navbar />

        <div className='mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:pb-24 md:pt-40'>
          <div className='max-w-3xl'>

            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
              Your travel plans
            </p>

            <h1 className='mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl'>
              My Trips
            </h1>

            <p className='mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8'>
              Keep every adventure organized in one place. Choose a trip to
              view its itinerary, places, and budget.
            </p>

          </div>
        </div>
      </section>

      <main className='mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:py-24'>

        <section>

          <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>

            <div>

              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                Your collection
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                Trips you're planning
              </h2>

              <p className='mt-3 max-w-2xl leading-7 text-[#475569]'>
                Select a trip to continue planning your adventure.
              </p>

            </div>

            <Link
              to='/'
              className='w-fit rounded-xl bg-[#185C4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#124B3C]'
            >
              + Create new trip
            </Link>

          </div>

          <div className='mt-10 grid gap-6 md:grid-cols-2'>

            {trips.map((trip) => {

              const itinerary =
                trip.itinerary || []

              const days =
                itinerary.length

              const places =
                itinerary.reduce(
                  (total, day) =>
                    total +
                    (day.places?.length || 0),
                  0
                )

              return (
                <div
                  key={trip.id}
                  className='flex h-full flex-col'
                >

                  <TripCard
                    id={trip.id}
                    name={trip.name}
                    destination={trip.destination}
                    country={trip.country}
                    image={trip.image}
                    days={days}
                    places={places}
                  />

                  <div className='mt-3 flex items-center justify-end gap-4 px-1'>

                    <button
                      type='button'
                      onClick={() =>
                        handleOpenEditTrip(
                          trip
                        )
                      }
                      className='text-sm font-medium text-[#185C4A] transition hover:text-[#C76B4A]'
                    >
                      Edit trip
                    </button>

                    <button
                      type='button'
                      onClick={() =>
                        handleDeleteTrip(
                          trip.id,
                          trip.name ||
                            trip.destination ||
                            'this trip'
                        )
                      }
                      className='text-sm font-medium text-[#94A3B8] transition hover:text-red-500'
                    >
                      Delete trip
                    </button>

                  </div>

                </div>
              )
            })}

            <Link
              to='/'
              className='group flex min-h-[460px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-[#172033]/15 bg-white/60 p-8 text-center transition hover:border-[#185C4A]/30 hover:bg-white sm:rounded-[2rem]'
            >

              <span className='flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEF0] text-2xl font-light text-[#185C4A] transition group-hover:bg-[#185C4A] group-hover:text-white'>
                +
              </span>

              <h3 className='mt-5 text-xl font-bold text-[#172033]'>
                Plan another adventure
              </h3>

              <p className='mt-2 max-w-sm text-sm leading-6 text-[#475569]'>
                Explore a destination and create a new independent trip.
              </p>

              <span className='mt-6 rounded-xl border border-[#172033]/10 bg-white px-5 py-3 text-sm font-semibold text-[#172033] transition group-hover:bg-[#F3F4F1]'>
                Create a new trip
              </span>

            </Link>

          </div>

          {trips.length === 0 && (
            <div className='mt-8 rounded-[1.5rem] border border-[#172033]/8 bg-white px-6 py-14 text-center shadow-sm sm:rounded-[2rem] sm:px-8'>

              <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEF0] text-2xl text-[#185C4A]'>
                +
              </div>

              <h3 className='mt-5 text-xl font-bold text-[#172033]'>
                No trips yet
              </h3>

              <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-[#475569]'>
                Search for a destination, explore places, and create your
                first trip.
              </p>

              <Link
                to='/'
                className='mt-6 inline-flex rounded-xl bg-[#185C4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#124B3C]'
              >
                Explore destinations
              </Link>

            </div>
          )}

        </section>

        <section className='mt-20 border-t border-[#172033]/10 pt-16 sm:mt-24 sm:pt-20'>

          <div className='grid gap-6 lg:grid-cols-3'>

            <div className='rounded-[1.5rem] bg-white p-7 shadow-sm sm:rounded-[2rem] sm:p-8'>

              <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EEF0] font-bold text-[#185C4A]'>
                01
              </div>

              <h3 className='mt-6 text-xl font-bold text-[#172033]'>
                Choose a trip
              </h3>

              <p className='mt-3 text-sm leading-6 text-[#475569]'>
                Open any trip you've created to continue planning.
              </p>

            </div>

            <div className='rounded-[1.5rem] bg-white p-7 shadow-sm sm:rounded-[2rem] sm:p-8'>

              <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EEF0] font-bold text-[#185C4A]'>
                02
              </div>

              <h3 className='mt-6 text-xl font-bold text-[#172033]'>
                Build your itinerary
              </h3>

              <p className='mt-3 text-sm leading-6 text-[#475569]'>
                Add places and organize them across the days of your trip.
              </p>

            </div>

            <div className='rounded-[1.5rem] bg-white p-7 shadow-sm sm:rounded-[2rem] sm:p-8'>

              <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EEF0] font-bold text-[#185C4A]'>
                03
              </div>

              <h3 className='mt-6 text-xl font-bold text-[#172033]'>
                Track your budget
              </h3>

              <p className='mt-3 text-sm leading-6 text-[#475569]'>
                Add your estimated expenses and keep your trip spending
                organized.
              </p>

            </div>

          </div>

        </section>

      </main>

      <section className='px-5 pb-16 sm:px-6 sm:pb-20 md:pb-24'>

        <div className='mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] bg-[#185C4A] px-6 py-12 sm:rounded-[2rem] sm:px-8 sm:py-14 md:px-14 md:py-16'>

          <div className='flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between'>

            <div className='max-w-2xl'>

              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-sm'>
                Keep exploring
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
                Looking for your next destination?
              </h2>

              <p className='mt-4 leading-7 text-white/70'>
                Discover a new place and start planning another adventure.
              </p>

            </div>

            <Link
              to='/'
              className='w-fit rounded-full bg-[#F1E4CC] px-7 py-3.5 font-semibold text-[#172033] transition hover:bg-[#E8D6B5]'
            >
              Explore destinations →
            </Link>

          </div>

        </div>

      </section>

      {editingTrip && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/60 px-5 py-8 backdrop-blur-sm'>

          <div className='w-full max-w-lg rounded-[1.5rem] bg-white p-6 shadow-2xl sm:rounded-[2rem] sm:p-8'>

            <div className='flex items-start justify-between gap-4'>

              <div>

                <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
                  Edit trip
                </p>

                <h2 className='mt-2 text-2xl font-bold tracking-tight text-[#172033]'>
                  Update your trip
                </h2>

                <p className='mt-2 text-sm leading-6 text-[#475569]'>
                  Change the trip name or travel dates.
                </p>

              </div>

              <button
                type='button'
                onClick={
                  handleCloseEditTrip
                }
                className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F1] text-[#475569] transition hover:bg-[#E8EEF0]'
                aria-label='Close edit trip'
              >
                ×
              </button>

            </div>

            <form
              onSubmit={
                handleSaveEditTrip
              }
              className='mt-8 space-y-5'
            >

              <label className='block'>

                <span className='text-sm font-semibold text-[#172033]'>
                  Trip name
                </span>

                <input
                  type='text'
                  value={tripName}
                  onChange={(event) =>
                    setTripName(
                      event.target.value
                    )
                  }
                  className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-[#F8F9F7] px-4 py-3 text-sm text-[#172033] outline-none transition focus:border-[#185C4A]/40 focus:ring-2 focus:ring-[#185C4A]/10'
                  placeholder='Paris Summer Trip'
                />

              </label>

              <div className='grid gap-5 sm:grid-cols-2'>

                <label className='block'>

                  <span className='text-sm font-semibold text-[#172033]'>
                    Start date
                  </span>

                  <input
                    type='date'
                    min={today}
                    value={startDate}
                    onChange={(event) =>
                      setStartDate(
                        event.target.value
                      )
                    }
                    className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-[#F8F9F7] px-4 py-3 text-sm text-[#172033] outline-none transition focus:border-[#185C4A]/40 focus:ring-2 focus:ring-[#185C4A]/10'
                  />

                </label>

                <label className='block'>

                  <span className='text-sm font-semibold text-[#172033]'>
                    End date
                  </span>

                  <input
                    type='date'
                    min={startDate || today}
                    value={endDate}
                    onChange={(event) =>
                      setEndDate(
                        event.target.value
                      )
                    }
                    className='mt-2 w-full rounded-xl border border-[#172033]/10 bg-[#F8F9F7] px-4 py-3 text-sm text-[#172033] outline-none transition focus:border-[#185C4A]/40 focus:ring-2 focus:ring-[#185C4A]/10'
                  />

                </label>

              </div>

              {editError && (
                <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-600'>
                  {editError}
                </div>
              )}

              <div className='flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end'>

                <button
                  type='button'
                  onClick={
                    handleCloseEditTrip
                  }
                  className='rounded-xl border border-[#172033]/10 px-5 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F3F4F1]'
                >
                  Cancel
                </button>

                <button
                  type='submit'
                  className='rounded-xl bg-[#185C4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#124B3C]'
                >
                  Save changes
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      <Footer />

    </div>
  )
}

export default MyTrips