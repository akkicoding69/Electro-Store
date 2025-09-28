import './App.css';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import { ToastContainer, Zoom } from 'react-toastify';
import Index from './pages/Index';
import About from './pages/About';
import Services from './pages/Services';
import Cart from './pages/Cart';
import Store from './pages/Store';
import Dashboard from './pages/users/Dashboard';
import Profile from './pages/users/Profile';
import AboutUser from './pages/users/AboutUser';
import Contact from './pages/Contact'
import CustomNavbar from './components/Navbar';
import Login from './pages/Login';
import Registration from './pages/Registration';
import Home from './pages/users/Home';
import UserProvider from './context/UserProvider';
import Order from './pages/users/Order';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminHome from './pages/admin/AdminHome';
import AddProduct from './pages/admin/AddProduct';

function App() {
  return (

    <UserProvider>
    <BrowserRouter>
    <CustomNavbar/>
      <Routes>
        <Route path="/" element={<Index/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/services" element={<Services/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path="/store" element={<Store/>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/register' element={<Registration></Registration>}></Route>
        
        <Route path="/users" element={<Dashboard/>}>
          <Route path="home" element={<Home/>}></Route>
          <Route path="profile/:userId" element={<Profile/>}></Route>
          <Route path="about" element={<AboutUser/>}></Route>
          <Route path="orders" element={<Order/>}></Route>
        </Route>
        
        <Route path='/admin' element={<AdminDashboard/>}>
          <Route path='home' element={<AdminHome/>}/>
          <Route path='add-product' element={<AddProduct/>}/>
        </Route>
      </Routes>
    <ToastContainer 
    position='bottom-center' 
    theme='dark' 
    draggable 
    transition={Zoom}/>
    </BrowserRouter>
    </UserProvider>
  );
}

export default App;
