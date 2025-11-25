import React, { useState, useRef, useEffect, useCallback } from 'react';
import '../components/Navbar.css';
import logo from '../assets/Final Colorido poster.png';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggeredMenu from './StaggeredMenu';

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const st = ScrollTrigger.create({
      trigger: ".navbar-trigger",
      start: "top top",
      onEnter: () => navRef.current?.classList.add('is-fixed'),
      onLeaveBack: () => navRef.current?.classList.remove('is-fixed'),
    });

    return () => st.kill();
  }, []);

  const handleEventsClick = useCallback((e) => {
    try {
      const el = document.querySelector('.events') || document.getElementById('events');
      if (el) {
        if (e && e.preventDefault) e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    } catch (err) {
      // ignore
    }
    // otherwise allow Link to navigate to /Events
  }, []);
   const handleAccommodationClick = useCallback((e) => {
    try {
      const el = document.querySelector('.Accommodation') || document.getElementById('Accommodation');
      if (el) {
        if (e && e.preventDefault) e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    } catch (err) {
      // ignore
    }
    // otherwise allow Link to navigate to /Events
  }, []);
      const handleGalleryClick = useCallback((e) => {
        try {
          const el = document.querySelector('.gallery') || document.getElementById('gallery');
          if (el) {
            if (e && e.preventDefault) e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        } catch (err) {
          // ignore
        }
        // otherwise allow Link to navigate to /Events
      }, []);
      const handleContactClick = useCallback((e) => {
        try {
          const el = document.querySelector('.contacts') || document.getElementById('contacts');
          if (el) {
            if (e && e.preventDefault) e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        } catch (err) {
          // ignore
        }
      }, []);
 
  return (
    <div className="navbar-trigger" style={{height: '60px'}} >
    <nav ref={navRef} className="container">
      <Link to="/">
        <img
          src={logo}
          alt="Colorido 2025"
          className="logo"
          style={{ width: 100, height: 'auto', borderRadius: '50%' }}
        />
      </Link>

      <ul className="nav-links">
        <Link to="/"><li>Home</li></Link>
        <li>
          <a href="https://rvrjcce.ac.in/xrvrjchistory.php" 
             target="_blank" rel="noopener noreferrer">
            About College
          </a>
        </li>

        <Link to="/Accommodation" onClick={handleAccommodationClick} ><li>Accommodation</li></Link>
        <Link to="/Events" onClick={handleEventsClick}><li>Events</li></Link>
        <Link to="/Gallery" onClick={handleGalleryClick}><li>Gallery</li></Link>
        <Link to="/Contact" onClick={handleContactClick}><li>Contact</li></Link>
        
       
      </ul>
    </nav>
    </div>
  );
};

export default Navbar;
