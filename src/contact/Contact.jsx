import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import img_2_0_0 from './img_cd2f41ff9d.png';
import img_2_0_1 from './img_4bf03fdb08.png';
import img_2_0_2 from './img_8942029e05.png';
import img_2_0_3 from './img_0f7b9bcc74.png';
import img_4_0_0 from './img_0fcc28d094.png';
import img_4_0_1 from './img_0745ba478c.png';
import img_4_0_2 from './img_63d40e02a2.png';
import img_4_0_3 from './img_c451be5ebb.png';

const Contact = () => {
  return (
    <div className="page-wrapper">
      <Navbar />
      
  <div className="page-banner">
    <div className="banner-overlay">
      <h1 className="banner-title">Contact</h1>
    </div>
  </div>

      <main className="page-content">
  <section className="content-section sec-1 grid-cols-1">
    <div className="section-container">
    <div className="content-column">
<p className="page-paragraph">I am active on many Social Media Platforms and anyone can get in touch with me to solve doubts related to Admissions, Higher Studies or get an Appointment for Counseling or get solved their subject-related queries, or for other purposes related to the success of students.</p>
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
  <section className="content-section sec-3 grid-cols-1">
    <div className="section-container">
    <div className="content-column">
<h3 className="section-heading-3">Get Connected:</h3>
    </div>
    </div>
  </section>
  <section className="content-section sec-4 grid-cols-1">
    <div className="section-container">
    <div className="content-column">

<img src={img_4_0_0} alt="Content Media" className="content-image" />
<img src={img_4_0_1} alt="Content Media" className="content-image" />
<img src={img_4_0_2} alt="Content Media" className="content-image" />
<img src={img_4_0_3} alt="Content Media" className="content-image" />
    </div>
    </div>
  </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
