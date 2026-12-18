import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DestinationCard from '../components/DestinationCard'

function Home() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const destinations = [
    {
      name: 'Paris',
      country: 'France',
      image:
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Santorini',
      country: 'Greece',
      image:
        'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Tokyo',
      country: 'Japan',
      image:
        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Bali',
      country: 'Indonesia',
      image:
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'New York',
      country: 'United States',
      image:
        'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Dubai',
      country: 'United Arab Emirates',
      image:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'London',
      country: 'United Kingdom',
      image:
        'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Rome',
      country: 'Italy',
      image:
        'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Seoul',
      country: 'South Korea',
      image:
        'https://images.unsplash.com/photo-1797163289494-0cfdcebbf818?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    },
    {
      name: 'Barcelona',
      country: 'Spain',
      image:
        'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Amsterdam',
      country: 'Netherlands',
      image:
        'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Sydney',
      country: 'Australia',
      image:
        'https://images.unsplash.com/photo-1786423726196-035613ff7d74?q=80&w=954&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    },
    {
      name: 'Istanbul',
      country: 'Turkey',
      image:
        'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Prague',
      country: 'Czech Republic',
      image:
        'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Cape Town',
      country: 'South Africa',
      image:
        'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Singapore',
      country: 'Singapore',
      image:
        'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Rio de Janeiro',
      country: 'Brazil',
      image:
        'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Venice',
      country: 'Italy',
      image:
        'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1000&q=85',
    },
  ]

  const handleSearch = (event) => {
    event.preventDefault()

    const destination = search.trim()

    if (!destination) return

    navigate(
      `/destination/${encodeURIComponent(destination.toLowerCase())}`
    )
  }

  const destinationsPerPage = 6

  const totalPages = Math.ceil(
    destinations.length / destinationsPerPage
  )

  const startIndex = (currentPage - 1) * destinationsPerPage

  const visibleDestinations = destinations.slice(
    startIndex,
    startIndex + destinationsPerPage
  )

  return (
    <div className='min-h-screen bg-[#F3F4F1]'>
      <section
        className='relative min-h-[780px] overflow-hidden bg-cover bg-center'
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        <div className='absolute inset-0 bg-black/35' />

        <div className='absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/55' />

        <Navbar />

        <div className='relative z-10 flex min-h-[780px] items-center justify-center px-6 pt-24 pb-20'>
          <div className='mx-auto w-full max-w-4xl text-center text-white'>
            <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md'>
              <span className='h-2 w-2 rounded-full bg-[#C76B4A]' />

              <span className='text-sm font-medium tracking-wide text-white/90'>
                Your smarter way to travel
              </span>
            </div>

            <h1 className='mx-auto max-w-4xl text-xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl lg:text-7xl'>
              Discover places.
              <br />
              <span className='text-white/90'>Plan experiences.</span>
              <br />
              Travel better.
            </h1>

            <p className='mx-auto mt-7 max-w-2xl text-base leading-7 text-white/80 md:text-lg'>
              Explore destinations, discover places worth visiting, check the
              weather, and organize your journey — all in one place.
            </p>

            <form
              onSubmit={handleSearch}
              className='mx-auto mt-9 w-full max-w-2xl rounded-2xl border border-white p-2 shadow-2xl'
            >
              <div className='flex flex-col gap-2 sm:flex-row'>
                <div className='flex min-w-0 flex-1 items-center gap-3 px-4'>
                  <span className='text-xl text-[#164E63]'>
                    ⌕
                  </span>

                  <input
                    type='text'
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder='Where do you want to go?'
                    className='w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-400'
                  />
                </div>

                <button
                  type='submit'
                  className='rounded-xl bg-[#F7EEDB] px-8 py-3 font-semibold text-black transition hover:bg-[#E8D6B5]'
                >
                  Explore
                </button>
              </div>
            </form>

            <div className='mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-white/75'>
              <span className='flex items-center gap-2'>
                <span className='text-[#C76B4A]'>✦</span>
                Destinations
              </span>

              <span className='flex items-center gap-2'>
                <span className='text-[#C76B4A]'>✦</span>
                Places to explore
              </span>

              <span className='flex items-center gap-2'>
                <span className='text-[#C76B4A]'>✦</span>
                Weather insights
              </span>

              <span className='flex items-center gap-2'>
                <span className='text-[#C76B4A]'>✦</span>
                Trip planning
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-6 py-24'>
        <div className='grid gap-12 lg:grid-cols-2 lg:items-end'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.25em] text-[#C76B4A]'>
              Explore the world
            </p>

            <h2 className='mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#172033] md:text-5xl'>
              Your journey starts with a place worth discovering.
            </h2>
          </div>

          <p className='max-w-xl text-base leading-7 text-[#475569] lg:ml-auto'>
            Whether you're planning a weekend escape or a long-awaited
            adventure, Tripwise brings the information you need together so
            you can spend less time researching and more time experiencing.
          </p>
        </div>
      </section>

      <section
        id='destinations'
        className='mx-auto max-w-7xl px-6 pb-24'
      >
        <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Get inspired
            </p>

            <h2 className='mt-3 text-3xl font-bold tracking-tight text-[#172033] md:text-4xl'>
              Popular destinations
            </h2>

            <p className='mt-3 text-[#475569]'>
              Start exploring some of the world's most exciting places.
            </p>
          </div>
        </div>

        <div className='mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {visibleDestinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              name={destination.name}
              country={destination.country}
              image={destination.image}
            />
          ))}
        </div>

        <div className='mt-10 flex items-center justify-center gap-2'>
          <button
            type='button'
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className='rounded-lg border border-[#172033]/10 bg-white px-4 py-2 text-sm font-medium text-[#172033] transition hover:bg-[#F3F4F1] disabled:cursor-not-allowed disabled:opacity-40'
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              type='button'
              onClick={() => setCurrentPage(index + 1)}
              className={`h-10 w-10 rounded-lg text-sm font-semibold transition ${
                currentPage === index + 1
                  ? 'bg-[#185C4A] text-white'
                  : 'bg-white text-[#172033] hover:bg-[#F3F4F1]'
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            type='button'
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className='rounded-lg border border-[#172033]/10 bg-white px-4 py-2 text-sm font-medium text-[#172033] transition hover:bg-[#F3F4F1] disabled:cursor-not-allowed disabled:opacity-40'
          >
            →
          </button>
        </div>
      </section>

      <section className='bg-[#DCE7E2]'>
        <div className='mx-auto max-w-7xl px-6 py-24'>
          <div className='max-w-2xl'>
            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Simple planning
            </p>

            <h2 className='mt-3 text-4xl font-bold tracking-tight text-[#172033] md:text-5xl'>
              Plan your trip in three steps.
            </h2>

            <p className='mt-4 max-w-xl leading-7 text-[#475569]'>
              From finding your destination to organizing your itinerary,
              Tripwise keeps the process simple.
            </p>
          </div>

          <div className='mt-14 grid gap-8 md:grid-cols-3'>
            <div className='rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md'>
              <span className='text-5xl font-bold text-[#164E63]'>
                01
              </span>

              <h3 className='mt-8 text-xl font-bold text-[#172033]'>
                Discover
              </h3>

              <p className='mt-3 leading-7 text-[#475569]'>
                Search destinations and discover places, attractions and
                experiences worth visiting.
              </p>
            </div>

            <div className='rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md'>
              <span className='text-5xl font-bold text-[#164E63]'>
                02
              </span>

              <h3 className='mt-8 text-xl font-bold text-[#172033]'>
                Organize
              </h3>

              <p className='mt-3 leading-7 text-[#475569]'>
                Add the places you love to your trip and organize them by
                day to create your itinerary.
              </p>
            </div>

            <div className='rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md'>
              <span className='text-5xl font-bold text-[#164E63]'>
                03
              </span>

              <h3 className='mt-8 text-xl font-bold text-[#172033]'>
                Experience
              </h3>

              <p className='mt-3 leading-7 text-[#475569]'>
                Keep your plans, places and estimated budget together and
                enjoy your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-6 py-24'>
        <div className='grid overflow-hidden rounded-[2rem] bg-[#172033] lg:grid-cols-2'>
          <div className='p-8 md:p-12 lg:p-16'>
            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-[#C76B4A]'>
              Travel intelligence
            </p>

            <h2 className='mt-4 text-4xl font-bold leading-tight text-white md:text-5xl'>
              More than a destination search.
            </h2>

            <p className='mt-6 max-w-xl leading-7 text-white/65'>
              Get useful destination information, current weather, places to
              explore, and a simple way to turn your ideas into a real
              itinerary.
            </p>

            <div className='mt-8 space-y-4'>
              <div className='flex items-center gap-4 text-white'>
                <span className='flex h-10 w-10 items-center justify-center rounded-full bg-white/10'>
                  ✓
                </span>
                <span>Destination information</span>
              </div>

              <div className='flex items-center gap-4 text-white'>
                <span className='flex h-10 w-10 items-center justify-center rounded-full bg-white/10'>
                  ✓
                </span>
                <span>Weather information</span>
              </div>

              <div className='flex items-center gap-4 text-white'>
                <span className='flex h-10 w-10 items-center justify-center rounded-full bg-white/10'>
                  ✓
                </span>
                <span>Places and attractions</span>
              </div>

              <div className='flex items-center gap-4 text-white'>
                <span className='flex h-10 w-10 items-center justify-center rounded-full bg-white/10'>
                  ✓
                </span>
                <span>Personal trip planning</span>
              </div>
            </div>
          </div>

          <div className='min-h-[450px]'>
            <img
              src='https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85'
              alt='Mountain travel landscape'
              className='h-full w-full object-cover'
            />
          </div>
        </div>
      </section>

      <section className='px-6 pb-24'>
        <div className='mx-auto max-w-5xl rounded-[2rem] bg-[#164E63] px-8 py-16 text-center md:px-16 md:py-20'>
          <p className='text-sm font-semibold uppercase tracking-[0.25em] text-white/60'>
            Your next adventure
          </p>

          <h2 className='mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl'>
            Where will Tripwise take you?
          </h2>

          <p className='mx-auto mt-5 max-w-2xl leading-7 text-white/75'>
            Start exploring destinations and build a trip you'll actually
            look forward to.
          </p>

          <a
            href='#destinations'
            className='mt-8 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-[#164E63] transition hover:bg-[#F7F4EE]'
          >
            Start exploring
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home