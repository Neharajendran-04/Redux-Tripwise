import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const getDestination = createAsyncThunk(
  'destination/getDestination',
  async (cityName, { rejectWithValue }) => {
    try {
      const geoResponse = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName
        )}&count=1&language=en&format=json`
      )

      const city = geoResponse.data.results?.[0]

      if (!city) {
        return rejectWithValue('Destination not found')
      }
      const apiKey = import.meta.env.VITE_REST_COUNTRIES_API_KEY

      const countryResponse = await axios.get(
        `https://api.restcountries.com/countries/v5?q=${encodeURIComponent(
          city.country
        )}`,
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        }
      )
      console.log(countryResponse.data);
      

      const country =
        countryResponse.data?.data?.objects?.[0]

      if (!country) {
        return rejectWithValue(
          'Country information not found'
        )
      }
      return {
        ...country,

        cityName: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        countryCode: city.country_code,
      }
    } catch (error) {
      console.error(
        'Destination API error:',
        error.response?.data || error.message
      )

      return rejectWithValue(
        error.response?.data?.message ||
          'Destination API failed'
      )
    }
  }
)

const destinationSlice = createSlice({
  name: 'destination',

  initialState: {
    destination: null,
    loading: false,
    error: '',
  },

  reducers: {
    clearDestination: (state) => {
      state.destination = null
      state.error = ''
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getDestination.pending, (state) => {
        state.loading = true
        state.destination = null
        state.error = ''
      })

      .addCase(getDestination.fulfilled, (state, action) => {
        state.loading = false
        state.destination = action.payload
        state.error = ''
      })

      .addCase(getDestination.rejected, (state, action) => {
        state.loading = false
        state.destination = null
        state.error =
          action.payload || 'Destination API failed'
      })
  },
})

export const { clearDestination } = destinationSlice.actions

export default destinationSlice.reducer