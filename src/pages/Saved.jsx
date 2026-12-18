import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DestinationCard from '../components/DestinationCard'
import PlaceCard from '../components/PlaceCard'

import {
  removeSavedDestination,
  removeSavedPlace,
} from '../redux/slices/savedSlice'

function Saved() {
  const dispatch = useDispatch()

  const savedDestinations = useSelector(
    (state) =>
      state.savedReducer.destinations
  )

  const savedPlaces = useSelector(
    (state) =>
      state.savedReducer.places
  )

  const handleRemoveDestination = (
    destinationId
  ) => {
    dispatch(
      removeSavedDestination(
        destinationId
      )
    )
  }

  const handleRemovePlace = (
    placeId
  ) => {
    dispatch(
      removeSavedPlace(placeId)
    )
  }

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>
      <section className='bg-[#172033]'>
        <Navbar />
        <div className='mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:pb-24 md:pt-40'>

          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
            Your collection
          </p>

          <h1 className='mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl'>
            Saved
          </h1>

          <p className='mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8'>
            Keep destinations and places you love in one place so they're
            easy to find when you're ready to plan.
          </p>

        </div>

      </section>

      <main className='mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:py-24'>

        <section>

          <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>

            <div>

              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                Destinations
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                Saved destinations
              </h2>

              <p className='mt-3 max-w-xl leading-7 text-[#475569]'>
                Places you've saved for a future adventure.
              </p>

            </div>

            <span className='w-fit rounded-full bg-white px-4 py-2 text-sm font-medium text-[#475569] shadow-sm'>
              {savedDestinations.length} saved
            </span>

          </div>

          {savedDestinations.length > 0 ? (

            <div className='mt-10 grid gap-6 md:grid-cols-2'>

              {savedDestinations.map(
                (destination) => (
                  <div
                    key={destination.id}
                    className='relative'
                  >

                    <DestinationCard
                      name={
                        destination.name
                      }
                      country={
                        destination.country
                      }
                      image={
                        destination.image
                      }
                    />

                    <button
                      type='button'
                      onClick={() =>
                        handleRemoveDestination(
                          destination.id
                        )
                      }
                      aria-label={`Remove ${destination.name} from saved`}
                      className='absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg text-[#C76B4A] shadow-sm backdrop-blur-sm transition hover:bg-white'
                    >
                      ♥
                    </button>

                  </div>
                )
              )}

            </div>

          ) : (

            <div className='mt-10 rounded-[1.5rem] border border-dashed border-[#172033]/15 bg-white px-6 py-14 text-center sm:rounded-[2rem] sm:px-8'>

              <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEF0] text-2xl text-[#185C4A]'>
                ♡
              </div>

              <h3 className='mt-5 text-xl font-bold text-[#172033]'>
                No saved destinations
              </h3>

              <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-[#475569]'>
                Save destinations you're interested in and come back to them
                when you're ready to plan.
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

          <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>

            <div>

              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                Places
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                Saved places
              </h2>

              <p className='mt-3 max-w-xl leading-7 text-[#475569]'>
                Landmarks, attractions, and experiences you've saved while
                exploring.
              </p>

            </div>

            <span className='w-fit rounded-full bg-white px-4 py-2 text-sm font-medium text-[#475569] shadow-sm'>
              {savedPlaces.length} saved
            </span>

          </div>

          {savedPlaces.length > 0 ? (

            <div className='mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3'>

              {savedPlaces.map(
                (place) => (
                  <div
                    key={place.id}
                    className='relative'
                  >

                    <PlaceCard
                      id={place.id}
                      name={place.name}
                      category={
                        place.category
                      }
                      description={
                        place.description
                      }
                      location={
                        place.location
                      }
                      openingHours={
                        place.openingHours
                      }
                      accessible={
                        place.accessible
                      }
                      website={
                        place.website
                      }
                    />

                    <button
                      type='button'
                      onClick={() =>
                        handleRemovePlace(
                          place.id
                        )
                      }
                      aria-label={`Remove ${place.name} from saved`}
                      className='absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-[#C76B4A] shadow-sm transition hover:bg-[#F7F8F6]'
                    >
                      ♥
                    </button>

                  </div>
                )
              )}

            </div>

          ) : (

            <div className='mt-10 rounded-[1.5rem] border border-dashed border-[#172033]/15 bg-white px-6 py-14 text-center sm:rounded-[2rem] sm:px-8'>

              <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEF0] text-2xl text-[#185C4A]'>
                ♡
              </div>

              <h3 className='mt-5 text-xl font-bold text-[#172033]'>
                No saved places
              </h3>

              <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-[#475569]'>
                Save interesting places while exploring a destination and
                they'll appear here.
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

        <section className='mt-20 sm:mt-24'>

          <div className='rounded-[1.5rem] bg-[#E8EEF0] px-6 py-12 sm:rounded-[2rem] sm:px-10 sm:py-14 md:px-14'>

            <div className='flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between'>

              <div className='max-w-2xl'>

                <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                  Keep discovering
                </p>

                <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                  Your next favorite place is out there.
                </h2>

                <p className='mt-4 leading-7 text-[#475569]'>
                  Explore more destinations and save the places that catch
                  your eye.
                </p>

              </div>

              <Link
                to='/'
                className='w-fit rounded-full bg-[#185C4A] px-7 py-3.5 font-semibold text-white transition hover:bg-[#124B3C]'
              >
                Explore destinations →
              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  )
}

export default Saved