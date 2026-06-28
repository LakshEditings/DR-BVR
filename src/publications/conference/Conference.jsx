import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import img_5_0_0 from './img_0fcc28d094.png';
import img_5_0_1 from './img_0745ba478c.png';
import img_5_0_2 from './img_c451be5ebb.png';

const Conference = () => {
  const conferenceCategories = [
    {
      title: "International Conference Publications",
      desc: "Research papers presented and published in international conferences across the globe.",
      path: "/publications/conference/international-conference",
      count: "217 Papers"
    },
    {
      title: "National Conference Publications",
      desc: "Research papers presented and published in national conferences and seminars within India.",
      path: "/publications/conference/national-conference",
      count: "76 Papers"
    }
  ];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Conferences</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2">Conference Publications & Presentations</h2>
              <p className="page-paragraph">
                Explore papers presented at international and national scientific conferences by Dr. B. Vijaya Ramnath.
              </p>
              
              <div className="cards-grid">
                {conferenceCategories.map((cat, idx) => (
                  <Link to={cat.path} key={idx} className="nav-card">
                    <div>
                      <h3 className="nav-card-title">{cat.title}</h3>
                      <p className="nav-card-desc">{cat.desc}</p>
                    </div>
                    <div className="nav-card-footer">
                      <span>View Presentations ({cat.count})</span> →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section sec-3 grid-cols-2">
          <div className="section-container">
            <div className="content-column">
              <p className="page-paragraph">I was the Session Chair & Reviewer for the International Conference on Advances in Materials, Manufacturing and Applied Sciences-2017 (ICAMMAS-17)</p>
            </div>
            <div className="content-column">
              <p className="page-paragraph">Dr. B. Vijaya Ramnath was the Chairperson for First International Conference on Advances in Materials & Manufacturing Engineering-2014 (ICAMME-14)</p>
            </div>
          </div>
        </section>

        <section className="content-section sec-4 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
              <div className="media-row" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
                <img src={img_5_0_0} alt="Content Media" className="content-image" style={{ maxWidth: '30%' }} />
                <img src={img_5_0_1} alt="Content Media" className="content-image" style={{ maxWidth: '30%' }} />
                <img src={img_5_0_2} alt="Content Media" className="content-image" style={{ maxWidth: '30%' }} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Conference;
