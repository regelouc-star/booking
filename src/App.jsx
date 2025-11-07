import 'bootstrap/dist/css/bootstrap.min.css';
import  Menu from "./components/Menu";
import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import TouristSpots from "./pages/TouristSpots";
import Schedule from "./pages/Schedule";
import Review from "./pages/Review";
import User from "./pages/User";

function App() {

  return (
    
      <div className="App-content">
        <BrowserRouter>
        <Menu/>
        <Routes>
           <Route path="home" element = {<Home/>}/>
             <Route path="user" element = {<User/>}/>
            <Route path="booking" element = {<Booking/>}/>
             <Route path="touristspots" element = {<TouristSpots/>}/>
              <Route path="schedule" element = {<Schedule/>}/>
               <Route path="review" element = {<Review/>}/>

        </Routes>
        </BrowserRouter>
       
      </div>
     
    
  )
}

export default App