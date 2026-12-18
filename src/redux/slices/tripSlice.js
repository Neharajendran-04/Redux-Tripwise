import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  trips: [],
  activeTripId: null,
}

const createItinerary = (startDate, endDate) => {
  if (!startDate || !endDate) {
    return [
      {
        day: 1,
        date: 'Day 1',
        places: [],
      },
    ]
  }

  const start = new Date(`${startDate}T00:00:00`)
  const end = new Date(`${endDate}T00:00:00`)

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime())
  ) {
    return [
      {
        day: 1,
        date: 'Day 1',
        places: [],
      },
    ]
  }

  if (end < start) {
    return [
      {
        day: 1,
        date: 'Day 1',
        places: [],
      },
    ]
  }

  const itinerary = []
  const current = new Date(start)
  let dayNumber = 1

  while (current <= end) {
    itinerary.push({
      day: dayNumber,
      date: current.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      places: [],
    })

    current.setDate(current.getDate() + 1)
    dayNumber += 1
  }

  return itinerary
}

const tripSlice = createSlice({
  name: 'trips',

  initialState,

  reducers: {
    createTrip: (state, action) => {
      const {
        id,
        name,
        destination,
        country,
        image,
        startDate,
        endDate,
      } = action.payload

      const trip = {
        id: id || Date.now().toString(),

        name:
          name ||
          `${destination} Trip`,

        destination,
        country: country || '',
        image: image || '',

        startDate: startDate || '',
        endDate: endDate || '',

        itinerary: createItinerary(
          startDate,
          endDate
        ),

        budget: {
          accommodation: 0,
          food: 0,
          transport: 0,
          activities: 0,
          other: 0,
        },
      }

      state.trips.push(trip)

      state.activeTripId = trip.id
    },

    updateTrip: (state, action) => {
      const {
        tripId,
        name,
        startDate,
        endDate,
      } = action.payload

      const trip = state.trips.find(
        (item) =>
          String(item.id) === String(tripId)
      )

      if (!trip) {
        return
      }

      const oldItinerary =
        trip.itinerary || []

      const newItinerary =
        createItinerary(
          startDate,
          endDate
        )

      const oldDaysByNumber =
        new Map(
          oldItinerary.map((day) => [
            day.day,
            day,
          ])
        )

      newItinerary.forEach((day) => {
        const existingDay =
          oldDaysByNumber.get(day.day)

        if (existingDay) {
          day.places =
            existingDay.places || []
        }
      })

      trip.name =
        name?.trim() ||
        trip.name

      trip.startDate =
        startDate || ''

      trip.endDate =
        endDate || ''

      trip.itinerary =
        newItinerary
    },

    deleteTrip: (state, action) => {
      state.trips =
        state.trips.filter(
          (trip) =>
            String(trip.id) !==
            String(action.payload)
        )

      if (
        String(state.activeTripId) ===
        String(action.payload)
      ) {
        state.activeTripId = null
      }
    },

    setActiveTrip: (state, action) => {
      state.activeTripId =
        action.payload
    },

    addPlaceToDay: (state, action) => {
      const {
        tripId,
        day,
        place,
      } = action.payload

      const trip =
        state.trips.find(
          (trip) =>
            String(trip.id) ===
            String(tripId)
        )

      if (!trip) {
        return
      }

      const selectedDay =
        trip.itinerary.find(
          (item) =>
            item.day === day
        )

      if (!selectedDay) {
        return
      }

      const exists =
        selectedDay.places.some(
          (item) =>
            String(item.id) ===
            String(place.id)
        )

      if (!exists) {
        selectedDay.places.push(place)
      }
    },

    removePlaceFromDay: (
      state,
      action
    ) => {
      const {
        tripId,
        day,
        placeId,
      } = action.payload

      const trip =
        state.trips.find(
          (trip) =>
            String(trip.id) ===
            String(tripId)
        )

      if (!trip) {
        return
      }

      const selectedDay =
        trip.itinerary.find(
          (item) =>
            item.day === day
        )

      if (!selectedDay) {
        return
      }

      selectedDay.places =
        selectedDay.places.filter(
          (place) =>
            String(place.id) !==
            String(placeId)
        )
    },

    movePlaceToDay: (
      state,
      action
    ) => {
      const {
        tripId,
        fromDay,
        toDay,
        placeId,
      } = action.payload

      const trip =
        state.trips.find(
          (trip) =>
            String(trip.id) ===
            String(tripId)
        )

      if (!trip) {
        return
      }

      const sourceDay =
        trip.itinerary.find(
          (day) =>
            day.day === fromDay
        )

      const targetDay =
        trip.itinerary.find(
          (day) =>
            day.day === toDay
        )

      if (!sourceDay || !targetDay) {
        return
      }

      const place =
        sourceDay.places.find(
          (item) =>
            String(item.id) ===
            String(placeId)
        )

      if (!place) {
        return
      }

      sourceDay.places =
        sourceDay.places.filter(
          (item) =>
            String(item.id) !==
            String(placeId)
        )

      const alreadyExists =
        targetDay.places.some(
          (item) =>
            String(item.id) ===
            String(placeId)
        )

      if (!alreadyExists) {
        targetDay.places.push(place)
      }
    },

    updateBudget: (
      state,
      action
    ) => {
      const {
        tripId,
        category,
        amount,
      } = action.payload

      const trip =
        state.trips.find(
          (trip) =>
            String(trip.id) ===
            String(tripId)
        )

      if (!trip) {
        return
      }

      trip.budget[category] =
        Number(amount) || 0
    },
  },
})

export const {
  createTrip,
  updateTrip,
  deleteTrip,
  setActiveTrip,
  addPlaceToDay,
  removePlaceFromDay,
  movePlaceToDay,
  updateBudget,
} = tripSlice.actions

export default tripSlice.reducer