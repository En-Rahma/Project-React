import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css'
import Navbar from './components/navbar/nav';
import Navbar2 from "./components/nav/Navbar2"
import { Route, Routes } from 'react-router-dom';
import HomapageSections from './components/homepagesections';
import Shoppage from './components/shopgpage/shoppage';
import Footer from './components/footer/footer';
import Productditals from './components/product/producpageditals';
import Cardproduct from './components/Card/card';
import ContactUs from "./components/ContactUs/contactus";
import Login from "./components/navbar/login"
import Register from "./components/navbar/rogister"
import Profile from './components/Profile/profile'

function App() {

  return (
    <>
    <div>
      <Navbar2 />
    </div>
<Navbar/>
<Routes>
<Route path='/' element={<HomapageSections/>}/>
<Route path='/shppage' element={<Shoppage/>}/>
<Route path='/productditals/:id' element={<Productditals/>}/>
<Route path='/cardproduct' element={<Cardproduct/>}/>
<Route path='/contactus' element={<ContactUs/>}/>
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/profile" element={<Profile />} />
</Routes>

<Footer/>


    </>
  )
}

export default App
