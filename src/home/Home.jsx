import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import img_4_0_0 from './img_0fcc28d094.png';

const Home = () => {
  return (
    <div className="page-wrapper">
      <Navbar />
      
  <div className="page-banner">
    <div className="banner-overlay">
      <h1 className="banner-title">Dr.B. Vijaya Ramnath</h1>
    </div>
  </div>

      <main className="page-content">
  <section className="content-section sec-1 grid-cols-1">
    <div className="section-container">
    <div className="content-column">
<p className="page-paragraph">Featured In Stanford’s List Of Top 2% Scientists In The World-2023</p>
<p className="page-paragraph">AICTE - Chhatra Vishwakarma Awardee-2017</p>
<p className="page-paragraph">AICTE- Margdarshan Coordinator</p>
<p className="page-paragraph">Dr.Radhakrishnan Gold Medal Awardee, 2015</p>
<p className="page-paragraph">Best Professor Awardee, 2013</p>
    </div>
    </div>
  </section>
  <section className="content-section sec-2 grid-cols-1">
    <div className="section-container">
    <div className="content-column">
<p className="page-paragraph">I am currently working as Professor & Head, Department of Mechanical Engineering, Sri Sairam Engineering College, Chennai, and working in the institution since 2000. I have a total Teaching experience of 25 years and published more than 140 Scopus articles, Authored 35 Books, and also Produced 14 Ph.D. I have organized about 26 Workshops & Symposiums, 4 National & Int. Conferences, and 6 FDP/STTP....I have attended more than 80 National Conferences and 200 International conferences in India and Abroad. I received Rs.50 Lakhs fund for a Government project and have Membership in Societies namely, ISTE, SAE, IIIE, IEEE, and IWS.</p>
<p className="page-paragraph">Research Links:</p>
<p className="page-paragraph"><a href="https://scholar.google.com/citations?user=iIAGys0AAAAJ&hl=en" className="page-link" target="_blank" rel="noopener noreferrer">https://scholar.google.com/citations?user=iIAGys0AAAAJ&hl=en</a></p>
<p className="page-paragraph"><a href="https://www.scopus.com/authid/detail.uri?authorId=54394666400" className="page-link" target="_blank" rel="noopener noreferrer">https://www.scopus.com/authid/detail.uri?authorId=54394666400</a></p>
<p className="page-paragraph"><a href="https://vidwan.inflibnet.ac.in/profile/183567" className="page-link" target="_blank" rel="noopener noreferrer">https://vidwan.inflibnet.ac.in/profile/183567</a></p>
<p className="page-paragraph"><a href="https://sairam.irins.org/profile/183567" className="page-link" target="_blank" rel="noopener noreferrer">https://sairam.irins.org/profile/183567</a></p>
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
    </div>
    </div>
  </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
