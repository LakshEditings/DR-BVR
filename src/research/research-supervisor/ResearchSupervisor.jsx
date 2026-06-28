import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import img_3_0_0 from './img_0fcc28d094.png';
import img_3_0_1 from './img_0745ba478c.png';
import img_3_0_2 from './img_63d40e02a2.png';
import img_3_0_3 from './img_c451be5ebb.png';

const ResearchSupervisor = () => {
  const supervisors = [
    { univ: "Anna University, Chennai", year: "2014" },
    { univ: "Vels University, Chennai", year: "2012" },
    { univ: "AMET University, Chennai", year: "2014" },
    { univ: "Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya University, Kanchipuram", year: "2013" },
    { univ: "St.PETER’S University, Chennai", year: "2014" }
  ];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Research Supervisor</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <p className="page-paragraph" style={{ marginBottom: '24px' }}>
                Recognized and Approved Research Supervisor for guiding Doctoral (Ph.D.) scholars at various prestigious Universities:
              </p>

              <div className="cv-card-grid">
                {supervisors.map((item, index) => (
                  <div key={index} className="cv-card" style={{ borderLeft: '4px solid var(--accent-color)' }}>
                    <div className="cv-card-title">{item.univ}</div>
                    <div className="cv-card-subtitle">Approved since {item.year}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        <section className="content-section sec-2 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
            </div>
          </div>
        </section>
        
        <section className="content-section sec-3 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <img src={img_3_0_0} alt="Content Media" className="content-image" />
              <img src={img_3_0_1} alt="Content Media" className="content-image" />
              <img src={img_3_0_2} alt="Content Media" className="content-image" />
              <img src={img_3_0_3} alt="Content Media" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ResearchSupervisor;
