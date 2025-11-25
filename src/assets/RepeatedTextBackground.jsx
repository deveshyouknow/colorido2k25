import React from 'react';
import './RepeatedTextBackground.css'; // Import your CSS file

const RepeatedTextBackground = ({ text = "REPEATED TEXT" }) => {
  const numLines = 10; // Adjust as needed for desired density

  return (
    <div className="repeated-text-container">
      {Array.from({ length: numLines }).map((_, index) => (
        <div 
          key={index} 
          className="repeated-text-line" 
          style={{ animationDuration: `${20 + index * 2}s` }} // Vary animation speed
        >
          {text.repeat(50)} {/* Repeat the text multiple times */}
        </div>
      ))}
    </div>
  );
};

export default RepeatedTextBackground;