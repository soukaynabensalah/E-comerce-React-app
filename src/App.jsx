
import './App.css'
import { Routes, Route} from 'react-router'
import HomePage from './component/HomePage'
import Checkout from './component/Checkout'
import Orders from './component/Orders'
import Tracking from './component/Tracking'
import Headers from './component/Header'
import NotFound from './component/NotFound'

function App() {

  return (
    <>
      <Headers />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/tracking" element={<Tracking />} />

        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </>
  )
}

export default App
