import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import img_2_0_0 from './img_076d3873fc.png';
import img_4_0_0 from './img_0fcc28d094.png';
import img_4_0_1 from './img_0745ba478c.png';
import img_4_0_2 from './img_63d40e02a2.png';
import img_4_0_3 from './img_c451be5ebb.png';
import cvData from '../../cv_data.json';

const ProgramsAttended = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const attendedList = cvData.programs_attended || [];

  const filteredAttended = attendedList.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getYear = (text) => {
    const match = text.match(/\b(19|20)\d{2}\b/);
    return match ? match[0] : null;
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Programs Attended</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <p className="page-paragraph">Faculty Development Programs & International Conferences Attended/Participated</p>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search programs by keyword, location, year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredAttended.length} of {attendedList.length} programs
                </div>
              </div>

              {filteredAttended.length > 0 ? (
                <div className="program-list">
                  {filteredAttended.map((item, index) => {
                    const year = getYear(item);
                    return (
                      <div key={index} className="program-card">
                        <div className="program-info">
                          <div className="program-icon-badge">#{index + 1}</div>
                          <div className="program-text">{item}</div>
                        </div>
                        {year && <div className="program-year-badge">{year}</div>}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="no-results">No programs found matching your search.</div>
              )}
            </div>
          </div>
        </section>

        <section className="content-section sec-2 grid-cols-1">
          <div className="section-container" style={{ textAlign: 'center' }}>
            <div className="content-column">
              <img src={img_2_0_0} alt="Participation Certificate" className="content-image" style={{ maxWidth: '600px', width: '100%', margin: '0 auto', display: 'block' }} />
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
              <img src={img_4_0_0} alt="Connect 1" className="content-image" />
              <img src={img_4_0_1} alt="Connect 2" className="content-image" />
              <img src={img_4_0_2} alt="Connect 3" className="content-image" />
              <img src={img_4_0_3} alt="Connect 4" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProgramsAttended;
