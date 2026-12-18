import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  destinations: [],
  places: [],
}

const savedSlice = createSlice({
  name: 'saved',

  initialState,

  reducers: {
    saveDestination: (state, action) => {
      const exists =
        state.destinations.some(
          (item) =>
            String(item.id) ===
            String(action.payload.id)
        )

      if (!exists) {
        state.destinations.push(
          action.payload
        )
      }
    },

    removeSavedDestination: (
      state,
      action
    ) => {
      state.destinations =
        state.destinations.filter(
          (item) =>
            String(item.id) !==
            String(action.payload)
        )
    },

    savePlace: (state, action) => {
      const exists =
        state.places.some(
          (item) =>
            String(item.id) ===
            String(action.payload.id)
        )

      if (!exists) {
        state.places.push(
          action.payload
        )
      }
    },

    removeSavedPlace: (
      state,
      action
    ) => {
      state.places =
        state.places.filter(
          (item) =>
            String(item.id) !==
            String(action.payload)
        )
    },
  },
})

export const {
  saveDestination,
  removeSavedDestination,
  savePlace,
  removeSavedPlace,
} = savedSlice.actions

export default savedSlice.reducer