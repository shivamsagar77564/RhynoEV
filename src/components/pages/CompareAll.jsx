import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CompareAll.css';
import Compareall from '../../assets/CompareAll.jpg';

const CompareAll = () => {
  const navigate = useNavigate();

  const handleBuyNowClick = () => {
    navigate('/buy');
  };

  return (
    <div className="compare-page">
      <h1>Compare All Models</h1>
      <img src={Compareall} alt="Compare Models" className="compare-image" />
      <button className="buy-now-button" onClick={handleBuyNowClick}>Buy Now</button>
      <div className="comparison-table">
        <div className="table-header">
          <div>Specification</div>
          <div>Rhyno SE03 Lite</div>
          <div>Rhyno SE03</div>
          <div>Rhyno SE03 Max</div>
        </div>
        <div className="table-row">
          <div>Battery</div>
          <div>1.8Kwh</div>
          <div>2.7Kwh</div>
          <div>2.7Kwh</div>
        </div>
        <div className="table-row">
          <div>Battery Features</div>
          <div>LFP with 1500 cycles, Active Balancing, Waterproof (IP67)</div>
          <div>LFP with 1500 cycles, Active Balancing, Waterproof (IP67)</div>
          <div>LFP with 1500 cycles, Active Balancing, Waterproof (IP67)</div>
        </div>
        <div className="table-row">
          <div>Charging Time</div>
          <div>3 hours (12A)</div>
          <div>4 hours (12A)</div>
          <div>4 hours (12A)</div>
        </div>
        <div className="table-row">
          <div>Motor</div>
          <div>1500W</div>
          <div>1500W</div>
          <div>2000W</div>
        </div>
        <div className="table-row">
          <div>Max Speed</div>
          <div>50 km/h</div>
          <div>55 km/h</div>
          <div>60 km/h</div>
        </div>
        <div className="table-row">
          <div>Warranty on Electronics</div>
          <div>1 year</div>
          <div>1 year</div>
          <div>1 year</div>
        </div>
        <div className="table-row">
          <div>Max Range (@30km/h)</div>
          <div>100 km</div>
          <div>150 km</div>
          <div>200 km</div>
        </div>
        <div className="table-row">
          <div>Other Key Benefits</div>
          <div>Fire-safe battery, Range prediction, Comfortable ride, Stable and safe</div>
          <div>Fire-safe battery, Range prediction, Comfortable ride, Stable and safe</div>
          <div>Fire-safe battery, Range prediction, Comfortable ride, Stable and safe</div>
        </div>
        <div className="table-row">
          <div>Max Range (@45km/h)</div>
          <div>70 km</div>
          <div>110 km</div>
          <div>130 km</div>
        </div>
      </div>
    </div>
  );
};

export default CompareAll;
