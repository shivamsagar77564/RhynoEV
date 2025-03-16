import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SE03Lite.css';
import Se03liteRed from '../../assets/SE03Lite_Red.jpg';
import Se03liteBlue from '../../assets/SE03Lite_Blue.jpg';
import Se03liteBlack from '../../assets/SE03Lite_Black.jpg';

const SE03Lite = () => {
  const [selectedColor, setSelectedColor] = useState('red');
  const navigate = useNavigate();

  const handleColorChange = (event) => {
    setSelectedColor(event.target.value);
  };

  const getImageSrc = () => {
    switch (selectedColor) {
      case 'blue':
        return Se03liteBlue;
      case 'black':
        return Se03liteBlack;
      case 'red':
      default:
        return Se03liteRed;
    }
  };

  const handleBuyNowClick = () => {
    navigate('/buy');
  };

  return (
    <div className="product-page">
      <h1>Rhyno SE03 Lite</h1>
      <img src={getImageSrc()} alt="SE03 Lite" className="product-image" />
      <div className="color-selection">
        <label htmlFor="color-options">Select Color: </label>
        <select id="color-options" className="color-options" onChange={handleColorChange} value={selectedColor}>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="black">Black</option>
        </select>
      </div>
      <div className="product-details">
        <p>
          Indulge in the perfect harmony of power and range with this Rhyno. Offering an exhilarating experience with its robust 2000W motor, it ensures a thrilling ride while still delivering an impressive 80-100 km range on a single charge. Like its counterparts, this machine features the safety assurance of a fire-safe advanced LFP battery, along with the comprehensive benefits of owning a Rhino. Boasting a formidable combination of a 2000W motor and a 2.7kWh battery, this beast is ready to roar on the roads, providing an electrifying journey at every turn. Check out the other details below!
        </p>
        <table className="product-specs">
          <tbody>
            <tr>
              <td>Warranty on electronics:</td>
              <td>1 year</td>
            </tr>
            <tr>
              <td>Battery:</td>
              <td>1.8Kwh</td>
            </tr>
            <tr>
              <td>Max range (@30km/h):</td>
              <td>100 km</td>
            </tr>
            <tr>
              <td>Motor:</td>
              <td>1500W</td>
            </tr>
            <tr>
              <td>Charging time:</td>
              <td>3 hours (12A)</td>
            </tr>
            <tr>
              <td>Battery warranty:</td>
              <td>3 Years</td>
            </tr>
            <tr>
              <td>Max speed:</td>
              <td>50 km/h</td>
            </tr>
            <tr>
              <td>Max range (@full speed):</td>
              <td>70 km</td>
            </tr>
            <tr>
              <td>Max range (@45km/h):</td>
              <td>90 km</td>
            </tr>
            <tr>
              <td>Other key benefits:</td>
              <td>
                <ul>
                  <li>Fire-safe battery</li>
                  <li>Range prediction</li>
                  <li>Comfortable ride</li>
                  <li>Stable and safe</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td>Battery features:</td>
              <td>
                <ul>
                  <li>LFP with 1500 cycles</li>
                  <li>Active Balancing</li>
                  <li>Waterproof (IP67)</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <button className="buy-now-button" onClick={handleBuyNowClick}>Buy Now</button>
    </div>
  );
};

export default SE03Lite;
