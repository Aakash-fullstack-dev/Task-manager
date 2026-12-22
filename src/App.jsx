import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Task from './pages/Task';
import Dashbord from './pages/Dashbord';
import Navbar from './pages/Navbar';
import Settings from './pages/Abouticons/Settings';
import About from './pages/Abouticons/About';
import Information from './pages/Abouticons/Information'
import Taskcount from './pages/Leftdashbord/Taskcount';
import Yourtask from './pages/Showtasks/Yourtask';
import Taskadd from './pages/Taskadd';
import TimerTraker from './pages/Timer/TimerTraker';
import Login from './pages/login.jsx/login';
import Signup from './pages/login.jsx/signup';
 const App = () => {
  
    
    
  return (
    
        <Router>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/Task' element={<Task />}/>
        <Route path='Dashbord' element={<Dashbord />} />
        <Route path='Navbar' element={<Navbar />} />  
        <Route path='Settings' element={<Settings />} />  
        <Route path='About' element={<About />}/>
        <Route path='Information' element={<Information />} />
        <Route path='Taskcount'  element={<Taskcount />}/>    
        <Route path='YourTask' element={<Yourtask />} />     
        <Route path='TaskAdd' element={<Taskadd />} />
        <Route path='Time' element={<TimerTraker />} />     
      </Routes>
    </Router>
  );


  
}

export default App;