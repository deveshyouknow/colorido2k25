import React from 'react';
import ReactDOM from 'react-dom/client';
import './globals.css';
import './styles/App.css';
import App from './App';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Events from './components/content/Events';
const constrain=25;
const appDiv=document.getElementById('root');
let animationFrameId;
const moveHeroText=(e)=>{
  const {clientX,clientY}=e;
  const text3d=document.querySelector('#text3d');
  if (!text3d) return;
  const {x,y,width,height}=text3d.getBoundingClientRect();
  const calcRotateX=-(clientY -y -height/2)/(height/2)/constrain;
  const calcRotateY=(clientX -x-width/2)/(constrain*width/height);
  const translateX=(2*x+width-clientX)/(constrain*width/height);
  const translateY=(2*y+height-clientY)/constrain;

   text3d.style.transform = `perspective(400px) translate3d(${translateX}px, ${translateY}px, 0px) rotateX(${calcRotateX}deg) rotateY(${calcRotateY}deg)`;
   const calcRotateZ = (clientX - window.innerWidth / 2) / (constrain * width / height);
const h1 = text3d.querySelector('h1');
  h1.style.transform = `rotateZ(${calcRotateZ}deg)`;
  const shadows = text3d.querySelector('.shadows');
  shadows.style.transform = `rotateZ(${calcRotateZ}deg)`;

  [...shadows.children].forEach((shadow, i) => {
    shadow.style.transform = `translate3d(${-((calcRotateY * i) / 2)}px, ${
      (calcRotateX * i) / 2
    }px, ${i / 2}px)`;
  });
};

const handleMouseMove = (e) => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  requestAnimationFrame(() => moveHeroText(e));
};

appDiv.addEventListener('mousemove', handleMouseMove);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
<App/>
  </React.StrictMode>
);
