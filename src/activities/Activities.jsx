import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import img_2_0_0 from './img_0fcc28d094.png';
import img_2_0_1 from './img_0745ba478c.png';
import img_2_0_2 from './img_63d40e02a2.png';
import img_2_0_3 from './img_c451be5ebb.png';

const Activities = () => {
  return (
    <div className="page-wrapper">
      <Navbar />
      
  <div className="page-banner">
    <div className="banner-overlay">
      <h1 className="banner-title">Activities</h1>
    </div>
  </div>

      <main className="page-content">
  <section className="content-section sec-1 grid-cols-1">
    <div className="section-container">
    <div className="content-column">
<h3 className="section-heading-3">Get Connected:</h3>
    </div>
    </div>
  </section>
  <section className="content-section sec-2 grid-cols-1">
    <div className="section-container">
    <div className="content-column">

<img src={img_2_0_0} alt="Content Media" className="content-image" />
<img src={img_2_0_1} alt="Content Media" className="content-image" />
<img src={img_2_0_2} alt="Content Media" className="content-image" />
<img src={img_2_0_3} alt="Content Media" className="content-image" />
    </div>
    </div>
  </section>
      </main>

      <Footer />
    </div>
  );
};

export default Activities;
