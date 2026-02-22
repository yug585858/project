import { Routes, Route } from 'react-router-dom'
import { About, Cart, Collection, Contact, 
         Home, Login, Orders, PlaceOrder, 
         Product, Profile } from './pages/index.js'
import { Footer, Navbar, Search } from './components'
 import { ToastContainer, toast } from 'react-toastify';
import Razorpay from './pages/Razorpay.jsx';
 
 function App() {
  

  return (
  <div className='px-4 sm:px-[5vm] md:px-[7vw] lg:px-[9vw]'> 
  <ToastContainer position='bottom-right' />
  <Navbar/>
  <Search />
  <Routes>
    <Route path={'/'} exact element={<Home />}/>
    <Route path={'/about'} element={<About />}/>
    <Route path={'/collection'} element={<Collection />}/>
    <Route path={'/contact'} element={<Contact />}/>
    <Route path={'/cart'} element={<Cart />}/>
    <Route path={'/placeOrders'} element={<PlaceOrder />}/>
    <Route path={'/product/:id'} element={<Product />}/>
    <Route path={'/login'} element={<Login />}/>
    <Route path={'/orders'} element={<Orders />}/>
    <Route path={'/razorpay'} element={<Razorpay />}/>
    <Route path={'/profile'} element={<Profile />}/>
  </Routes>
  <Footer />

  </div>

  )
}

export default App
