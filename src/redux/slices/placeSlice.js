import {
  createSlice,
  createAsyncThunk,
} from '@reduxjs/toolkit'
import axios from 'axios'

export const getPlaces = createAsyncThunk(
  'places/getPlaces',
  async (
    { latitude, longitude },
    { rejectWithValue }
  ) => {
    try {
      const apiKey =
        import.meta.env.VITE_GEOAPIFY_API_KEY

      const result = await axios.get(
        'https://api.geoapify.com/v2/places',
        {
          params: {
            categories:
              'tourism,entertainment,catering.restaurant',
            filter: `circle:${longitude},${latitude},30000`,
            bias: `proximity:${longitude},${latitude}`,
            limit: 20,
            apiKey,
          },
        }
      )

      return result.data?.features || []
    } catch (error) {
      console.error(
        'Places API error:',
        error.response?.data ||
          error.message
      )

      return rejectWithValue(
        error.response?.data?.message ||
          'Places API failed'
      )
    }
  }
)

const placeSlice = createSlice({
  name: 'places',

  initialState: {
    places: [],
    selectedPlace: null,
    loading: false,
    error: '',
  },

  reducers: {
    selectPlace: (state, action) => {
      state.selectedPlace =
        action.payload
    },

    clearSelectedPlace: (state) => {
      state.selectedPlace = null
    },

    clearPlaces: (state) => {
      state.places = []
      state.selectedPlace = null
      state.error = ''
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(
        getPlaces.pending,
        (state) => {
          state.loading = true
          state.places = []
          state.error = ''
        }
      )

      .addCase(
        getPlaces.fulfilled,
        (state, action) => {
          state.loading = false
          state.places =
            action.payload
          state.error = ''
        }
      )

      .addCase(
        getPlaces.rejected,
        (state, action) => {
          state.loading = false
          state.places = []
          state.error =
            action.payload ||
            'Places API failed'
        }
      )
  },
})

export const {
  selectPlace,
  clearSelectedPlace,
  clearPlaces,
} = placeSlice.actions

export default placeSlice.reducer