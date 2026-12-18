import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const getWeather = createAsyncThunk(
  'weather/getWeather',
  async ({ latitude, longitude }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast',
        {
          params: {
            latitude,
            longitude,
            current:
              'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
            timezone: 'auto',
          },
        }
      )

      return response.data
    } catch (error) {
      return rejectWithValue('Weather API failed')
    }
  }
)

const weatherSlice = createSlice({
  name: 'weather',

  initialState: {
    weather: null,
    loading: false,
    error: '',
  },

  reducers: {
    clearWeather: (state) => {
      state.weather = null
      state.error = ''
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(getWeather.pending, (state) => {
        state.loading = true
        state.weather = null
        state.error = ''
      })

      .addCase(getWeather.fulfilled, (state, action) => {
        state.loading = false
        state.weather = action.payload
        state.error = ''
      })

      .addCase(getWeather.rejected, (state, action) => {
        state.loading = false
        state.weather = null
        state.error = action.payload || 'Weather API failed'
      })
  },
})

export const { clearWeather } = weatherSlice.actions

export default weatherSlice.reducer