import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import './Hero.css';
import './fonts.css';
import Events from './content/Events.jsx';
import Gallery from './Gallery.jsx';
import Contact from './Contact.jsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackgroundLines } from "@/components/ui/background-lines";
import Navbar from "./Navbar.jsx";
import StaggeredMenu from "./StaggeredMenu.jsx";
import Accommodation from "./Accommodation.jsx";
import Transport from "./Transport.jsx";

const Hero = () => {
   const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },,
    { label: 'Events', ariaLabel: 'View our events', link: '/Events' },
    { label: 'Gallery', ariaLabel: 'View our gallery', link: '/Gallery' },
    { label: 'Accommodation', ariaLabel: 'Accommodation details', link: '/Accommodation' },
    { label: 'Transport', ariaLabel: 'Transport information', link: '/Transport' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/Contact' }
  ];

  // social items (was missing; caused runtime error)
  const socialItems = [
    { label: 'Twitter', ariaLabel: 'Twitter', link: 'https://twitter.com' },
    { label: 'Instagram', ariaLabel: 'Instagram', link: 'https://instagram.com' },
    { label: 'Facebook', ariaLabel: 'Facebook', link: 'https://facebook.com' },
  ];

  const heroRef = useRef(null); // create ref for hero-main
  const titleRef = useRef(null);
  const descRef = useRef(null); // ref for description <p>
  const eventsRef = useRef(null); // ref for events section
  const galleryRef = useRef(null); // ref for gallery section
  const accommodationRef = useRef(null); // ref for accommodation section
  const transportRef = useRef(null); // ref for transport section
  const contactRef = useRef(null); // ref for contact section

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Fade in TitleText on mount
    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power2.out' });
    }
    // Fade out hero-main when scrolled
    if (heroRef.current) {
      gsap.to(heroRef.current, {
        opacity: 0,
        y: -100,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
    // Blur to unblur description <p> when scrolled up
    if (descRef.current) {
      gsap.fromTo(
        descRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: descRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
    // Blur to unblur events section when scrolled up
    if (eventsRef.current) {
      gsap.fromTo(
        eventsRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: eventsRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
    // Blur to unblur gallery section when scrolled up
    if (galleryRef.current) {
      gsap.fromTo(
        galleryRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
    // Blur to unblur accommodation section when scrolled up
    if (accommodationRef.current) {
      gsap.fromTo(
        accommodationRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: accommodationRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
    // Blur to unblur transport section when scrolled up
    if (transportRef.current) {
      gsap.fromTo(
        transportRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: transportRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
    // Blur to unblur contact section when scrolled up
    if (contactRef.current) {
      gsap.fromTo(
        contactRef.current,
        { filter: 'blur(5px)' },
        {
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <>
    
     <div style={{ }}>
        {/* StaggeredMenu may live here or inside Navbar; passing socialItems prevents runtime error */}
        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={false}
          displayItemNumbering={false}
          menuButtonColor="#ffffffff"
          openMenuButtonColor="#000000ff"
          changeMenuColorOnOpen={true}
          colors={['#B19EEF', '#5227FF']}
          
          accentColor="#6000b4d0"
          onMenuOpen={() => console.log('Menu opened')}
          onMenuClose={() => console.log('Menu closed')}
        />
      </div>
      {/* Hero Section */}
      <div ref={heroRef} className="hero-main" style={{ width: '100%', marginTop: '1rem', padding: '0 1rem', boxSizing: 'border-box' }}>
        <BackgroundLines
          className="Background"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            paddingLeft: "1rem",
            paddingRight: "1rem",
            position: "relative",
            zIndex: 10,
            boxSizing: 'border-box',
          }}
        >
          <motion.h2
            ref={titleRef}
            className="TitleText"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 18, duration: 6, delay: 0.5 }}
            style={{
              background: "linear-gradient(to bottom, #0022ffff 0%, #9d00ffca 35%, #890375f5 65%, #0c0239ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              textAlign: "center",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
              position: "relative",
              zIndex: 20,
              paddingTop: "0.5rem",
              paddingBottom: "0.5rem",
              margin: "1.5rem 0",
              fontSize: "clamp(2.2rem, 6vw, 5rem)",
              textShadow:
                "0 0 12px rgba(110, 54, 190, 0.35), 0 0 20px rgba(102, 90, 154, 0.3)"
            }}
          >
            <div style={{ fontSize: window.innerWidth <= 768 ? '2.2rem' : '5rem' }}>COLORIDO</div>
            <div style={{ fontSize: window.innerWidth <= 768 ? '1.1rem' : '2.5rem', marginTop: window.innerWidth <= 768 ? '0.1rem' : '-0.5rem' }}>2K25</div>
          </motion.h2>
        </BackgroundLines>
      </div>

      {/* Navbar Section - sticky on scroll */}
      <div className="navbar-trigger">
        <Navbar />
      </div>

      {/* Description Section */}
      <p ref={descRef} style={{ fontFamily:'Dubai', color: '#fff', background: '#000', padding: window.innerWidth <= 768 ? '0.75rem' : '1.5rem', borderRadius: '10px', maxWidth: window.innerWidth <= 768 ? '98vw' : '1200px', margin: window.innerWidth <= 768 ? '16px auto' : '32px auto', textAlign: 'left', fontSize: window.innerWidth <= 768 ? '1rem' : '1.5rem', marginLeft: window.innerWidth <= 768 ? '0' : '20px', lineHeight:'1.4'}}>
        RVR & JC Colorido is the annual national-level cultural, technical, and sports festival of R.V.R. & J.C. College of Engineering, Guntur (Andhra Pradesh). It is one of the biggest campus fests in the region, organized by the Extra-Curricular & Co-Curricular Activities Committee (EC & CCAC).
      </p>

      <hr style={{ margin: '40px auto', border: 'none', borderTop: '2px solid #737373ff',width:'95%'}} />
      <motion.div
        className="events"
        ref={eventsRef}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1.2 }}
      >
        <Events />
      </motion.div>
      <hr style={{ margin: '40px auto', border: 'none', borderTop: '2px solid #737373ff',width:'95%'}} />
      <motion.div
        className="gallery"
        ref={galleryRef}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1.2 }}
      >
        <Gallery />
      </motion.div>
      <hr style={{ margin: '40px auto', border: 'none', borderTop: '2px solid #737373ff',width:'95%'}} />
      <motion.div
        className="Accommodation"
        ref={accommodationRef}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1.2 }}
      >
        <Accommodation />
      </motion.div>
      <hr style={{ margin: '40px auto', border: 'none', borderTop: '2px solid #737373ff',width:'95%'}} />
      <motion.div
        className="Transport"
        ref={transportRef}
        style={{justifyContent:'left', marginLeft:'20px'}}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1.2 }}
      >
        <Transport />
      </motion.div>
      <div style={{ width: '100%', position: 'relative' }}>
        <hr style={{ margin: '2px auto', border: 'none', borderTop: '2px solid #737373ff', width:'95%', position: 'center' }} />
        <motion.div
          className="contacts"
          ref={contactRef}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1.2 }}
        >
          <Contact />
        </motion.div>
      </div>
       
    </>
  );
};

export default Hero;
