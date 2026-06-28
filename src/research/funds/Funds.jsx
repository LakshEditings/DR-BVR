import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import cvData from '../../cv_data.json';
import img_3_0_0 from './img_0fcc28d094.png';
import img_3_0_1 from './img_0745ba478c.png';
import img_3_0_2 from './img_63d40e02a2.png';
import img_3_0_3 from './img_c451be5ebb.png';

const Funds = () => {
  const researchGrants = cvData.grants?.research || [];
  const academicGrants = cvData.grants?.academic || [];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Research & Academic Grants</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '10px' }}>Funds Received</h2>
              <p className="page-paragraph" style={{ fontWeight: '600', fontSize: '18px', color: 'var(--accent-color)', marginBottom: '24px' }}>
                Total Funds Received from AICTE & Other Agencies: Rs. 46.45 Lakhs
              </p>

              {/* Research Grants Section */}
              <h3 className="section-heading-3" style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px' }}>
                Research Grants
              </h3>
              {researchGrants.map((grant, index) => (
                <div key={index} className="cv-card" style={{ borderLeft: '4px solid #10b981', marginBottom: '24px' }}>
                  <div className="cv-card-title">{grant.title}</div>
                  <div className="cv-card-subtitle" style={{ color: 'var(--text-primary)' }}>
                    <strong>Funding Agency:</strong> {grant.agency}
                  </div>
                  <div className="cv-card-detail" style={{ marginTop: '8px' }}>
                    <strong>Grant Amount:</strong> <span style={{ color: '#10b981', fontWeight: '600' }}>{grant.amount}</span>
                  </div>
                  <div className="cv-card-detail">
                    <strong>Project Duration:</strong> {grant.commencement} to {grant.completion}
                  </div>
                </div>
              ))}

              {/* Academic Grants Section */}
              <h3 className="section-heading-3" style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '8px', marginTop: '32px', marginBottom: '16px' }}>
                Academic Grants (FDPs, SDPs, STTPs)
              </h3>
              <ul className="page-list">
                {academicGrants.map((item, index) => (
                  <li key={index} className="list-item" style={{ marginBottom: '14px' }}>
                    {item}
                  </li>
                ))}
              </ul>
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

export default Funds;
