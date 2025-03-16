import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/pages/Home';
import AboutUs from './components/pages/AboutUs';
import ContactUs from './components/pages/ContactUs';
import PreBook from './components/pages/PreBook';
import Rentals from './components/pages/Rentals';
import SE03Lite from './components/pages/SE03Lite';
import SE03 from './components/pages/SE03';
import SE03Max from './components/pages/SE03Max';
import CompareAll from './components/pages/CompareAll';
import BuyNow from './components/pages/BuyNow'; 
import PrivacyPolicy from './components/pages/PrivacyPolicy';  
import RefundPolicy from './components/pages/RefundPolicy';
import WebsitePolicy from './components/pages/WebsitePolicy';    
import Careers from './components/pages/Careers'; 

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/pre-book" element={<PreBook />} />
        <Route path="/rentals" element={<Rentals />} />
        <Route path="/se03lite" element={<SE03Lite />} />
        <Route path="/se03" element={<SE03 />} />
        <Route path="/se03max" element={<SE03Max />} />
        <Route path="/compare" element={<CompareAll />} />
        <Route path="/buy" element={<BuyNow />} /> 
        <Route path="/privacy-policy" component={<PrivacyPolicy />} />
        <Route path="/refund-policy" component={RefundPolicy} />
        <Route path="/website-policy" component={<WebsitePolicy />} />
        <Route path="/careers" component={<Careers />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
