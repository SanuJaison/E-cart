
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Footer from './components/Footer'
import Pnf from './pages/Pnf'
import ViewProduct from './pages/ViewProduct'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/view/:id' element={<ViewProduct/>} />
        <Route path="/*" element={<Pnf />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
