import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Destination from './pages/Destination'
import PlaceDetails from './pages/PlaceDetails'
import MyTrips from './pages/MyTrips'
import TripDetails from './pages/TripDetails'
import Saved from './pages/Saved'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/destination/:name' element={<Destination />} />
      <Route path='/place/:id' element={<PlaceDetails />} />
      <Route path='/my-trips' element={<MyTrips />} />
      <Route path='/my-trips/:tripId' element={<TripDetails />} />
      <Route path='/saved' element={<Saved />} />
    </Routes>
  )
}

export default App
