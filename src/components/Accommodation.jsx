import React from 'react';
import { motion } from 'framer-motion';
import './Accommodation.css';

const Accommodation = () => {
  return (
  <div className="accommodation-background">
    <h4 className="accommodation-title">
      Accommodation
    </h4>

    {/* ✨ NEW CARD WRAPPER */}
    <div className="accommodation-card">

      <div className="accommodation-container">

        <ul className="lists">
          <h3 className="note"><b>Note</b>:</h3>
          <li>
            Students coming from a radius of more than 50 kilometers from the college
            premises will be provided accommodation.
          </li>
          <li>For Boys, Accommodation will be in the Boy's hostel.</li>
          <li>For Girls, Accommodation will be in the Girl's hostel.</li>
        </ul>

        <h4 className="titles">Accommodation for Girls:</h4>
        <p className="details">
          Dr. N.C. Kotaiah, Professor in EEE
          <br />Convener, Girls Hostel
          <br />Phone: 9490776067
        </p>

        <h4 className="titles">Accommodation for Boys:</h4>
        <p className="details">
          Dr. B. Vara Prasada Rao, Professor in CSE
          <br />Convener, Boys Hostel, Phone: 9849717299
          <br />Mr. B. Sriram, Phone: 9059999801
          <br />Mr. G. Ravi, Phone: 9440722191
          <br />Mr. Sk. Mohammad Rasool, Phone: 9493775374
        </p>

      </div>
    </div>
  </div>
);
};

export default Accommodation;