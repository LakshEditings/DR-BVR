import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import cvData from '../../cv_data.json';
import img_3_0_0 from './img_0fcc28d094.png';
import img_3_0_1 from './img_0745ba478c.png';
import img_3_0_2 from './img_63d40e02a2.png';
import img_3_0_3 from './img_c451be5ebb.png';

const Phds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const scholars = cvData.phd_guidance?.scholars || [];
  const evaluations = cvData.phd_guidance?.evaluations || [];

  const filteredScholars = scholars.filter(scholar =>
    scholar.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scholar.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scholar.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scholar.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">PhDs Supervision</h1>
        </div>
      </div>

      <main className="page-content">
        {/* Interactive Scholar Database */}
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Doctoral Theses Guidance (PhD Scholars)</h2>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search scholars by name, university, thesis title, status..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredScholars.length} of {scholars.length} scholars
                </div>
              </div>

              {filteredScholars.length > 0 ? (
                <div className="premium-table-wrapper">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th style={{ width: '60px' }}>S.No</th>
                        <th>Scholar Name</th>
                        <th>University</th>
                        <th>Thesis Title</th>
                        <th style={{ width: '120px' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredScholars.map((scholar, index) => (
                        <tr key={index}>
                          <td>{scholar.sno}</td>
                          <td style={{ fontWeight: '600' }}>{scholar.name}</td>
                          <td>{scholar.university}</td>
                          <td style={{ fontStyle: 'italic' }}>{scholar.title}</td>
                          <td>
                            <span className={`status-badge ${scholar.status.toLowerCase()}`}>
                              {scholar.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no-results">No PhD scholars found matching your search.</div>
              )}
            </div>
          </div>
        </section>

        {/* Thesis Evaluations Section */}
        {evaluations.length > 0 && (
          <section className="content-section sec-eval grid-cols-1" style={{ backgroundColor: '#f8fafc', padding: '40px 0' }}>
            <div className="section-container">
              <div className="content-column">
                <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Thesis Evaluations & Viva-Voce Examinations</h2>
                <ul className="page-list">
                  {evaluations.map((item, index) => (
                    <li key={index} className="list-item" style={{ marginBottom: '12px' }}>
                      <strong style={{ color: 'var(--accent-color)' }}>[{item.type}]</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Original Document PDF Section */}
        <section className="content-section sec-pdf full-width">
          <div className="section-container">
            <h2 className="section-heading-2" style={{ textAlign: 'center', marginBottom: '20px' }}>Original Verification Document</h2>
            <div className="document-embed-container">
              <iframe 
                src="https://drive.google.com/file/d/1VP1YfgaueFgV_ollGt66mihIBqMkXS05/preview" 
                className="document-iframe" 
                title="Doctoral Theses Guidance PDF"
                allow="autoplay"
              ></iframe>
              <div className="embed-fallback-links">
                <a href="https://drive.google.com/open?id=1VP1YfgaueFgV_ollGt66mihIBqMkXS05" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open PDF in New Tab
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Connect Section */}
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

export default Phds;
