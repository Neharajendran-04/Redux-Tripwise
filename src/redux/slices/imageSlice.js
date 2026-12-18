import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const getDestinationImage = createAsyncThunk(
  'image/getDestinationImage',
  async (destinationName, { rejectWithValue }) => {
    try {
      const accessKey =
        import.meta.env.VITE_UNSPLASH_ACCESS_KEY

      const response = await axios.get(
        'https://api.unsplash.com/search/photos',
        {
          params: {
            query: `${destinationName} travel`,
            per_page: 1,
            orientation: 'landscape',
          },
          headers: {
            Authorization: `Client-ID ${accessKey}`,
          },
        }
      )

      const photo = response.data?.results?.[0]

      if (!photo) {
        return rejectWithValue(
          'Destination image not found'
        )
      }

      return {
        imageUrl: photo.urls.regular,
        photographerName: photo.user.name,
        photographerUrl: photo.user.links.html,
        unsplashUrl: 'https://unsplash.com',
      }
    } catch (error) {
      console.error(
        'Unsplash API error:',
        error.response?.data || error.message
      )

      return rejectWithValue(
        'Destination image failed'
      )
    }
  }
)

const imageSlice = createSlice({
  name: 'image',

  initialState: {
    image: null,
    loading: false,
    error: '',
  },

  reducers: {
    clearImage: (state) => {
      state.image = null
      state.error = ''
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        getDestinationImage.pending,
        (state) => {
          state.loading = true
          state.image = null
          state.error = ''
        }
      )

      .addCase(
        getDestinationImage.fulfilled,
        (state, action) => {
          state.loading = false
          state.image = action.payload
          state.error = ''
        }
      )

      .addCase(
        getDestinationImage.rejected,
        (state, action) => {
          state.loading = false
          state.image = null
          state.error =
            action.payload ||
            'Destination image failed'
        }
      )
  },
})

export const { clearImage } = imageSlice.actions

export default imageSlice.reducer