import React from 'react'
import './LoadingPage.css'
import LoadingImage from '../../assets/LoadingImage/SearchDoctor.svg'

function LoadingPage() {
  return (
    <div className="loading-container">
      <div className="loading-card">

        <div className="ecg-line">
          <svg viewBox="0 0 500 100">
            <path
              d="M0 50 H80 L100 20 L120 80 L150 50 H220 L240 40 L260 60 L300 50 H360 L380 10 L400 90 L420 50 H500"
            />
          </svg>
        </div>

        <img
          src={LoadingImage}
          alt="Loading"
          className="doctor-image"
        />

      <div className="animate-pulse text-gray-400 font-medium">
      <h2>Loading Please Wait...</h2>
      </div>

    </div>
    </div>
  );
}

export default LoadingPage;