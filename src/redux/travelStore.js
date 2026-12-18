import { configureStore } from '@reduxjs/toolkit'

import destinationReducer from './slices/destinationSlice'
import weatherReducer from './slices/weatherSlice'
import placeReducer from './slices/placeSlice'
import tripReducer from './slices/tripSlice'
import savedReducer from './slices/savedSlice'
import imageReducer from './slices/imageSlice'

const travelStore = configureStore({
  reducer: {
    destinationReducer,
    weatherReducer,
    placeReducer,
    tripReducer,
    savedReducer,
    imageReducer,
  },
})

export default travelStore