import React, { useState } from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import cvData from '../../../cv_data.json';
import img_3_0_0 from './img_0fcc28d094.png';
import img_3_0_1 from './img_0745ba478c.png';
import img_3_0_2 from './img_63d40e02a2.png';
import img_3_0_3 from './img_c451be5ebb.png';

const InternationalConference = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const conferences = cvData.international_conferences || [];

  const filteredConferences = conferences.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCitation = (text) => {
    let formatted = text;
    formatted = formatted.replace(
      /(B\.?\s*Vijaya\s*Ramnath\.?\s*B|B\.?\s*Vijaya\s*Ramnath|Vijaya\s*Ramnath\.?\s*B|Vijayaramnath\s*B|Vijaya\s*Ramnath)/gi,
      '<strong>$&</strong>'
    );
    formatted = formatted.replace(/(“[^”]+”|"[^"]+")/g, '<span class="paper-title-text">$1</span>');
    return formatted;
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">International Conference</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <p className="page-paragraph">International Conferences Presentation & Publication Details</p>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search international conferences by keyword, author, year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredConferences.length} of {conferences.length} conferences
                </div>
              </div>

              {filteredConferences.length > 0 ? (
                <div className="academic-list">
                  {filteredConferences.map((item, index) => (
                    <div key={index} className="academic-card">
                      <div className="academic-index-badge">#{index + 1}</div>
                      <div 
                        className="academic-text"
                        dangerouslySetInnerHTML={{ __html: formatCitation(item) }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">No conferences found matching your search.</div>
              )}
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

export default InternationalConference;
