import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import {
  movePlaceToDay,
  removePlaceFromDay,
} from '../redux/slices/tripSlice'

function ItineraryDay({
  day = 1,
  date = 'Monday, June 15',
  places = [],
  tripId,
  destination = '',
}) {
  const dispatch = useDispatch()

  const itinerary = useSelector((state) => {
    const trip = state.tripReducer.trips.find(
      (item) => String(item.id) === String(tripId)
    )

    return trip?.itinerary || []
  })

  const [movingPlaceId, setMovingPlaceId] =
    useState(null)

  const destinationPath = destination
    ? `/destination/${encodeURIComponent(destination)}`
    : '/'

  const otherDays = itinerary.filter(
    (item) => item.day !== day
  )

  const handleRemovePlace = (placeId) => {
    dispatch(
      removePlaceFromDay({
        tripId,
        day,
        placeId,
      })
    )
  }

  const handleMovePlace = (placeId, targetDay) => {
    if (!targetDay) {
      return
    }

    dispatch(
      movePlaceToDay({
        tripId,
        fromDay: day,
        toDay: Number(targetDay),
        placeId,
      })
    )

    setMovingPlaceId(null)
  }

  return (
    <div className='rounded-[1.5rem] bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex items-center gap-4'>
          <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#185C4A] text-lg font-bold text-white'>
            {day}
          </div>

          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.18em] text-[#C76B4A]'>
              Day {day}
            </p>

            <h3 className='mt-1 text-xl font-bold text-[#172033]'>
              {date}
            </h3>
          </div>
        </div>

        <Link
          to={destinationPath}
          className='w-fit rounded-xl border border-[#172033]/10 px-4 py-2 text-sm font-semibold text-[#172033] transition hover:bg-[#F3F4F1]'
        >
          + Add place
        </Link>
      </div>

      <div className='mt-7'>
        {places.length > 0 ? (
          <div className='space-y-3'>
            {places.map((place, index) => {
              const placeId =
                place.id ||
                `${place.name}-${index}`

              return (
                <div
                  key={placeId}
                  className='rounded-2xl border border-[#172033]/8 p-3 transition hover:border-[#185C4A]/20 hover:bg-[#F8F9F7]'
                >
                  <div className='flex items-center gap-4'>
                    {place.image ? (
                      <img
                        src={place.image}
                        alt={place.name}
                        className='h-16 w-16 shrink-0 rounded-xl object-cover'
                      />
                    ) : (
                      <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#E8EEF0] text-xl text-[#185C4A]'>
                        📍
                      </div>
                    )}

                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm font-semibold text-[#172033]'>
                        {place.name}
                      </p>

                      <p className='mt-1 text-xs text-[#475569]'>
                        {place.category || 'Place to visit'}
                      </p>

                      {place.location && (
                        <p className='mt-1 truncate text-xs text-[#94A3B8]'>
                          {place.location}
                        </p>
                      )}
                    </div>

                    <button
                      type='button'
                      onClick={() =>
                        setMovingPlaceId(
                          movingPlaceId === placeId
                            ? null
                            : placeId
                        )
                      }
                      disabled={otherDays.length === 0}
                      className='hidden shrink-0 rounded-lg border border-[#185C4A]/15 px-3 py-2 text-xs font-semibold text-[#185C4A] transition hover:bg-[#E8F2EE] disabled:cursor-not-allowed disabled:opacity-40 sm:block'
                    >
                      Move
                    </button>

                    <button
                      type='button'
                      onClick={() =>
                        handleRemovePlace(placeId)
                      }
                      className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-red-50 hover:text-red-500'
                      aria-label={`Remove ${place.name}`}
                    >
                      ×
                    </button>
                  </div>

                  {movingPlaceId === placeId && (
                    <div className='mt-4 flex flex-col gap-3 rounded-xl bg-[#F3F4F1] p-4 sm:flex-row sm:items-center sm:justify-between'>
                      <div>
                        <p className='text-sm font-semibold text-[#172033]'>
                          Move this place
                        </p>

                        <p className='mt-1 text-xs text-[#475569]'>
                          Choose another day in this trip.
                        </p>
                      </div>

                      <select
                        defaultValue=''
                        onChange={(event) =>
                          handleMovePlace(
                            placeId,
                            event.target.value
                          )
                        }
                        className='rounded-lg border border-[#172033]/10 bg-white px-3 py-2 text-sm font-medium text-[#172033] outline-none focus:border-[#185C4A]/40 focus:ring-2 focus:ring-[#185C4A]/10'
                      >
                        <option value='' disabled>
                          Select a day
                        </option>

                        {otherDays.map((otherDay) => (
                          <option
                            key={otherDay.day}
                            value={otherDay.day}
                          >
                            Day {otherDay.day} — {otherDay.date}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className='rounded-2xl border border-dashed border-[#172033]/15 bg-[#F8F9F7] px-6 py-10 text-center'>
            <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF0] text-xl text-[#185C4A]'>
              +
            </div>

            <h4 className='mt-4 font-semibold text-[#172033]'>
              Nothing planned yet
            </h4>

            <p className='mx-auto mt-2 max-w-sm text-sm leading-6 text-[#475569]'>
              Add places you want to visit and organize your day around them.
            </p>

            <Link
              to={destinationPath}
              className='mt-5 inline-flex rounded-xl bg-[#185C4A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#124B3C]'
            >
              Add a place
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default ItineraryDay