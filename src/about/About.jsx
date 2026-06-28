import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import cvData from '../cv_data.json';
import img_4_0_0 from './img_0187c0ad7e.png';
import img_6_0_0 from './img_0fcc28d094.png';

const About = () => {
  const personal = cvData.personal || {};
  const qualifications = personal.qualifications || [];
  const experience = personal.experience || [];

  const keyCompetencies = [
    "Initiated and Coordinating Industry Institute Interaction (III)",
    "Brought Industry Inside Institute program (InII)",
    "Coordinating internship activities in leading industries for both faculty and students",
    "Promoting consultancy work",
    "Coordinating publication wing of both college and department",
    "Board chairman for autonomous syllabus and curriculum framing",
    "Initiated innovation activities in the department through clinical labs"
  ];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">About Me</h1>
        </div>
      </div>

      <main className="page-content">
        {/* Intro & Key Competencies */}
        <section className="content-section sec-1 grid-cols-2">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Biography</h2>
              <p className="page-paragraph" style={{ fontSize: '18px', lineHeight: '1.7', color: 'var(--text-primary)' }}>
                I am <strong>Dr. B. Vijaya Ramnath</strong>, currently working as Professor & Head, Department of Mechanical Engineering, Sri Sairam Engineering College, Chennai. I have been working in this prestigious institution since 2000, dedicating over two decades to academic excellence, pioneering research in lean manufacturing and composite materials, and fostering strong industry-institute collaborations.
              </p>
            </div>

            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Key Competencies</h2>
              <ul className="page-list">
                {keyCompetencies.map((item, index) => (
                  <li key={index} className="list-item" style={{ marginBottom: '8px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Education & Experience Visual Section */}
        <section className="content-section sec-edu-exp grid-cols-2" style={{ backgroundColor: '#f8fafc', padding: '50px 0' }}>
          <div className="section-container">
            {/* Qualifications Timeline */}
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '25px', textAlign: 'center' }}>Educational Qualifications</h2>
              <div className="timeline" style={{ position: 'relative', paddingLeft: '20px', borderLeft: '2px solid var(--accent-color)' }}>
                {qualifications.map((item, index) => (
                  <div key={index} className="timeline-item" style={{ marginBottom: '24px', position: 'relative' }}>
                    <div className="timeline-dot" style={{
                      position: 'absolute',
                      left: '-26px',
                      top: '4px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-color)',
                      border: '2px solid white'
                    }}></div>
                    <div style={{ fontWeight: '700', fontSize: '18px', color: 'var(--accent-color)' }}>{item.year}</div>
                    <div style={{ fontWeight: '600', fontSize: '16px', margin: '4px 0' }}>{item.degree} — {item.spec}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{item.univ}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '25px', textAlign: 'center' }}>Professional Experience</h2>
              <div className="timeline" style={{ position: 'relative', paddingLeft: '20px', borderLeft: '2px solid #10b981' }}>
                {experience.map((item, index) => (
                  <div key={index} className="timeline-item" style={{ marginBottom: '24px', position: 'relative' }}>
                    <div className="timeline-dot" style={{
                      position: 'absolute',
                      left: '-26px',
                      top: '4px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      border: '2px solid white'
                    }}></div>
                    <div style={{ fontWeight: '700', fontSize: '18px', color: '#10b981' }}>{item.period}</div>
                    <div style={{ fontWeight: '600', fontSize: '16px', margin: '4px 0' }}>{item.role}</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '500' }}>{item.dept}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{item.inst}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Verification Embed */}
        <section className="content-section sec-pdf full-width">
          <div className="section-container">
            <h2 className="section-heading-2" style={{ textAlign: 'center', marginBottom: '20px' }}>Credentials & Service Record</h2>
            <div className="document-embed-container">
              <iframe 
                src="https://drive.google.com/file/d/1SxfPBrEh2Mal1GfSq7HgL1Mk18bngqe_/preview" 
                className="document-iframe" 
                title="Qualifications & Experience PDF"
                allow="autoplay"
              ></iframe>
              <div className="embed-fallback-links">
                <a href="https://drive.google.com/open?id=1SxfPBrEh2Mal1GfSq7HgL1Mk18bngqe_" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open PDF in New Tab
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section sec-5 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
            </div>
          </div>
        </section>

        <section className="content-section sec-6 grid-cols-1">
          <div className="section-container" style={{ textAlign: 'center' }}>
            <div className="content-column">
              <img src={img_6_0_0} alt="Connect Profile" className="content-image" style={{ maxWidth: '600px', width: '100%', margin: '0 auto', display: 'block' }} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
