import React from 'react';
import img1 from '../assets/Images/img1.jpg';
import img2 from '../assets/Images/img2.jpg';
import img3 from '../assets/Images/img3.jpg';
import img4 from '../assets/Images/img4.jpg';
import img5 from '../assets/Images/img5.jpg';
import img6 from '../assets/Images/img6.jpg';
import './Gallery.css';
import SplitText from '../assets/SpitText';
const images = [img1, img2, img3, img4, img5, img6];
const handleAnimationComplete = () => {
  console.log('All letters have animated!');
}

const Gallery = () => (
      <> <SplitText
  text="Gallery"
  className="gallery-title"
  textStyle={{
    background: "linear-gradient(to right, #3cf7ff, #1fbfd0, #7d4dff, #ff4fb5)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent",

    textShadow: `
      0 0 2px rgba(255,255,255,0.25),
      0 0 6px rgba(140, 90, 255, 0.28)
    `,
    
    filter: "brightness(1.15)",
    fontSmooth: "antialiased",
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
    textRendering: "optimizeLegibility",

    fontWeight: 800,
    letterSpacing: "-0.02em",
    fontSize: window.innerWidth <= 768 ? "2.5rem" : "5.5rem",
    lineHeight: "1.1",
  }}
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>

  <div id="gallery-container" className="gallery-container">
    {images.map((src, idx) => (
      <img
        key={idx}
        src={src}
        alt={`Gallery ${idx + 1}`}
        className="gallery-img-hover"
      />
    ))}
  </div>
  </>
);

export default Gallery;