import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero';
import Footer from './components/content/Footer';
import Events from './components/content/Events';
import Gallery from './components/Gallery';
import Accommodation from './components/Accommodation';
import Contact from './components/Contact';
import './styles/App.css'
// Animated cursor removed to avoid extra dependency
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ClickSpark from './ClickSpark.jsx';
const App=()=>{
  
  return(
    <div>
      {/* Animated cursor removed to reduce external dependencies */}
      
    <BrowserRouter>
      <ClickSpark
        sparkColor='#fff'
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
      >
      <Routes>
        <Route path="/components/content/Events" element={<Events/>}/>
        <Route path="/" element={<Hero/>}/>
        <Route path="*" element={null}/>
        <Route path="/components/Gallery" element={<Gallery/>}/>
        <Route path="/components/Accommodation" element={<Accommodation/>}/>
        <Route path="/components/Contact" element={<Contact/>}/>
      </Routes>
    
      <Footer/>
      </ClickSpark>
    </BrowserRouter>
    
    </div>
  );
}
export default App;