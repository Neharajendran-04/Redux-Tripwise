import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ItineraryDay from '../components/ItineraryDay'
import BudgetCalculator from '../components/BudgetCalculator'

function TripDetails() {
  const { tripId } = useParams()

  const trips = useSelector(
    (state) => state.tripReducer.trips
  )

  const trip = trips.find(
    (item) =>
      String(item.id) === String(tripId)
  )

  if (!trip) {
    return (
      <div className='min-h-screen bg-[#F3F4F1]'>

        <Navbar />

        <main className='mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5 py-20 sm:px-6'>

          <div className='text-center'>

            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Trip not found
            </p>

            <h1 className='mt-3 text-4xl font-bold text-[#172033]'>
              We couldn't find this trip
            </h1>

            <p className='mx-auto mt-4 max-w-md leading-7 text-[#475569]'>
              The trip you're looking for doesn't exist or may have been
              removed.
            </p>

            <Link
              to='/my-trips'
              className='mt-7 inline-flex rounded-xl bg-[#185C4A] px-6 py-3 font-semibold text-white transition hover:bg-[#124B3C]'
            >
              ← Back to My Trips
            </Link>

          </div>

        </main>

        <Footer />

      </div>
    )
  }

  const itinerary = trip.itinerary || []

  const days = itinerary.length

  const places = itinerary.reduce(
    (total, day) =>
      total + (day.places?.length || 0),
    0
  )

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>

      <section className='relative overflow-hidden bg-[#172033]'>

        <div className='absolute inset-0'>

          {trip.image ? (
            <img
              src={trip.image}
              alt={trip.destination}
              className='h-full w-full object-cover opacity-40'
            />
          ) : (
            <div className='h-full w-full bg-[#185C4A]' />
          )}

          <div className='absolute inset-0 bg-gradient-to-b from-[#172033]/75 via-[#172033]/65 to-[#172033]' />

        </div>

        <Navbar />

        <div className='relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:pb-24 md:pt-44'>

          <div className='flex flex-wrap items-center gap-2 text-sm text-white/55'>

            <Link
              to='/'
              className='transition hover:text-white'
            >
              Home
            </Link>

            <span>/</span>

            <Link
              to='/my-trips'
              className='transition hover:text-white'
            >
              My Trips
            </Link>

            <span>/</span>

            <span className='text-white/90'>
              {trip.destination}
            </span>

          </div>

          <div className='mt-8 max-w-4xl'>

            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
              Your trip
            </p>

            <h1 className='mt-3 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl'>
              {trip.name || trip.destination}
            </h1>

            <p className='mt-4 text-lg text-white/70 sm:text-xl'>
              {trip.destination}
              {trip.country ? `, ${trip.country}` : ''}
            </p>

            <div className='mt-7 flex flex-wrap gap-3'>

              <span className='rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm'>
                {days} {days === 1 ? 'day' : 'days'}
              </span>

              <span className='rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm'>
                {places} {places === 1 ? 'place' : 'places'}
              </span>

            </div>

          </div>

        </div>

      </section>

      <main className='mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:py-24'>

        <Link
          to='/my-trips'
          className='inline-flex items-center gap-2 text-sm font-semibold text-[#185C4A] transition hover:text-[#C76B4A]'
        >
          ← Back to My Trips
        </Link>

        {(trip.startDate || trip.endDate) && (
          <div className='mt-8 flex flex-wrap gap-3'>

            {trip.startDate && (
              <div className='rounded-xl border border-[#172033]/10 bg-white px-5 py-4'>
                <p className='text-[10px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]'>
                  Start date
                </p>

                <p className='mt-1 text-sm font-semibold text-[#172033]'>
                  {trip.startDate}
                </p>
              </div>
            )}

            {trip.endDate && (
              <div className='rounded-xl border border-[#172033]/10 bg-white px-5 py-4'>
                <p className='text-[10px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]'>
                  End date
                </p>

                <p className='mt-1 text-sm font-semibold text-[#172033]'>
                  {trip.endDate}
                </p>
              </div>
            )}

          </div>
        )}

        <section className='mt-12'>

          <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>

            <div>

              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B4A] sm:text-sm'>
                Your itinerary
              </p>

              <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl'>
                Organize your days
              </h2>

              <p className='mt-3 max-w-xl leading-7 text-[#475569]'>
                Plan what you want to see and organize each place around your
                travel days.
              </p>

            </div>

          </div>

          <div className='mt-10 space-y-5'>

            {itinerary.map((day) => (
              <ItineraryDay
                key={day.day}
                day={day.day}
                date={day.date}
                places={day.places || []}
                tripId={trip.id}
                destination={trip.destination}
              />
            ))}

          </div>

        </section>

        <section className='mt-20 border-t border-[#172033]/10 pt-16 sm:mt-24 sm:pt-20'>

          <BudgetCalculator
            tripId={trip.id}
            budget={trip.budget}
          />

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
                Looking for another destination?
              </h2>

              <p className='mt-4 leading-7 text-white/70'>
                Discover a new place and create another independent trip.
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

      <Footer />

    </div>
  )
}

export default TripDetails