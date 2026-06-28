import React, { useState } from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import cvData from '../../../cv_data.json';
import img_3_0_0 from './img_0fcc28d094.png';
import img_3_0_1 from './img_0745ba478c.png';
import img_3_0_2 from './img_c451be5ebb.png';

const ScopusIndexedJournals = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const journals = cvData.scopus_journals || [];
  const proceedings = cvData.scopus_proceedings || [];

  const filteredJournals = journals.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProceedings = proceedings.filter(item =>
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
          <h1 className="banner-title">Scopus Indexed</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <p className="page-paragraph">SCOPUS INDEXED JOURNALS & PROCEEDINGS</p>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search journals & proceedings by author, title, journal name, year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredJournals.length} journals and {filteredProceedings.length} proceedings
                </div>
              </div>

              <h2 className="section-heading-2" style={{ marginTop: '20px', marginBottom: '15px' }}>
                a) SCOPUS INDEXED JOURNALS
              </h2>
              {filteredJournals.length > 0 ? (
                <div className="academic-list">
                  {filteredJournals.map((item, index) => (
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
                <div className="no-results">No journals found matching your search.</div>
              )}

              <h2 className="section-heading-2" style={{ marginTop: '40px', marginBottom: '15px' }}>
                b) SCOPUS INDEXED CONFERENCE PROCEEDINGS
              </h2>
              {filteredProceedings.length > 0 ? (
                <div className="academic-list">
                  {filteredProceedings.map((item, index) => (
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
                <div className="no-results">No proceedings found matching your search.</div>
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ScopusIndexedJournals;
