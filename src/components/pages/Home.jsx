import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Home.css";
import vehicle1 from "../../assets/vehicle1.jpg";
import vehicle2 from "../../assets/vehicle2.jpg";
import vehicle3 from "../../assets/vehicle3.jpg";
import vehicle4 from "../../assets/vehicle4.jpg";
import vehicle5 from "../../assets/vehicle5.jpg";

const Home = () => {
  const [showMorePhotos, setShowMorePhotos] = useState(false);
  const [changingWord, setChangingWord] = useState("Style");
  const navigate = useNavigate();

  const words = ["Style", "Elegance", "Minimalism", "Comfort"];

  useEffect(() => {
    const interval = setInterval(() => {
      setChangingWord((prevWord) => {
        const currentIndex = words.indexOf(prevWord);
        const nextIndex = (currentIndex + 1) % words.length;
        return words[nextIndex];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const uspSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  const initialProducts = [
    {
      id: 'se03-lite',
      image: vehicle1,
    },
    {
      id: 'se03',
      image: vehicle2,
    },
    {
      id: 'se03-max',
      image: vehicle3,
    },
  ];

  const additionalProducts = [
    {
      id: 'se03-max-2',
      image: vehicle4,
    },
    {
      id: 'se03-lite-2',
      image: vehicle5,
    },
  ];

  const [products, setProducts] = useState(initialProducts);

  const handleShowMoreImages = () => {
    setShowMorePhotos(!showMorePhotos);
    if (!showMorePhotos) {
      setProducts([...initialProducts, ...additionalProducts]);
    } else {
      setProducts(initialProducts);
    }
  };

  const handlePreBookClick = () => {
    navigate('/pre-book');
  };

  return (
    <div className="home">
      <div className="front-line">
        <h1>
          Let's Elevate Your Ride Experience With Rhyno – Where Superiority Meets <span id="changing-word">{changingWord}</span>
        </h1>
      </div>
      <div className="product-checkout">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} style={{ maxWidth: "100%", height: "auto" }} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="more-images-button">
        <button onClick={handleShowMoreImages}>
          {showMorePhotos ? "Show Fewer Images" : "Show More Images......"}
        </button>
      </div>
      <div className="usp-section">
        <h2>Our USP</h2>
        <Slider {...uspSettings} className='ourUsp'>
          <div className='1'>
            <h3>LFP Battery</h3>
            <p>Rhyno is equipped with Lithium Iron Phosphate (LFP) batteries,
 renowned for their safety features—eliminating the risk of fire associated with other
 Lithium batteries. These batteries boast a broader temperature range, ideal for the
 diverse Indian climate. Our technology enhances Rhyno's longevity, complemented
 by an Active Balancing Smart Battery Management System (BMS) for extended life
 and reduced maintenance. Each battery undergoes rigorous waterproofing tests
 according to IP76 standards. But it doesn't stop there—our technology goes the extra
 mile in ensuring the battery's lasting durability. Connect with us to discover the
 thoughtful engineering behind our batteries!</p>
          </div>
          <div className='2'>
            <h3>Wider Tyres</h3>
            <p> Now, say goodbye to skidding and embrace the leaning turns!
 Featuring first-of-its-kind, 9.5-inch wider tyres that make this machine an enormous
 beast that ensures stability on different terrains such as wet roads, mud, and sand.</p>
          </div>
          <div className='3'>
            <h3>Range Prediction</h3>
            <p>Many budget-friendly electric scooters overlook this crucial
 feature, causing riders to experience range anxiety. With Rhyno, you can ride with
 peace of mind, thanks to the scooter providing precise information about the
 remaining battery.</p>
          </div>
          <div className='4'>
            <h3>Extraordinary Experience</h3>
            <p> Rhyno is more than just a mode of transportation. It is
 an experience of sheer comfort and style! A seamless fusion of minimalism,
 sophistication, and a touch of masculinity!</p>
          </div>
          <div className='5'>
            <h3>Rugged and Simple Design</h3>
            <p> We’ve had enough of the EVs looking and feeling like
 fragile plastic toys. Often fading out and shamelessly breaking in minor accidents,
 ending up spending weeks and months at service stations for complex repairs. We
 took a bold step of making something raw, rugged, and practical. We kept it so
 simple that even your trusted local mechanic can understand and repair most of it. If
 you have reached this far, why not to take a test ride? Click here to locate your
 nearest dealership or book a test ride at your home!</p>
          </div>
        </Slider>
      </div>
      <div className="pre-book-floating">
        <button onClick={handlePreBookClick}>Pre-book Now</button>
      </div>
    </div>
  );
};

export default Home;
