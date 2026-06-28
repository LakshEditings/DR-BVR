import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import cvData from '../cv_data.json';
import img_4_0_0 from './img_e6f5aae10d.png';
import img_4_1_0 from './img_278fc50769.png';
import img_8_0_0 from './img_0fcc28d094.png';
import img_8_0_1 from './img_0745ba478c.png';
import img_8_0_2 from './img_63d40e02a2.png';
import img_8_0_3 from './img_c451be5ebb.png';

const Recognitions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const awards = cvData.recognitions?.awards || [];
  const reviewers = cvData.recognitions?.reviewers || [];
  const memberships = cvData.recognitions?.memberships || [];
  
  // Custom combined list of session chair and resource person events for full search support
  const academicRoles = [
    "Acted as Expert committee member for IGNOU –SAPET inspection team.",
    "Acted as University Examination external examiner and camp officer for the central valuation conducted by Anna University of Technology, Chennai, 2011.",
    "Acted as Jury for the various technical symposium organized in Engineering Colleges in Tamil Nadu, India.",
    "Acted as Session Chair for National Conference on NCAME -2013, Dept.of Mechanical Engineering, Sri Sairam Engineering College, Chennai.",
    "Acted as Session Chair for National Conference on ETDM -2013, Dept.of Mechanical Engineering, Saveetha Engineering College, Chennai.",
    "Acted as Session Chair for International conference ICCIAMR -2013, Dept. of Mechanical Engineering, Vel’s University, Chennai.",
    "Acted as Session Chair for National conference on ETDTM-14, Dept. of Mechanical Engineering, April 7-8, 2014, Saveetha Engineering College, Chennai.",
    "Acted as Session Chair for International conference on ICCIAMR-2014, Dept. of Mechanical Engineering, May 2-3, 2014, VELS University, Chennai.",
    "Acted as Session Chair for International conference -ICFTME-2014, Dept.of Mechanical Engineering, March 4 & 5 2014, Thiruvalluvar College of Engineering and Technology. Keynote speaker on Lean manufacturing.",
    "Acted as Session Chair for International conference - ICAMME 2014, Dept.of Mechanical Engineering, 19 & 20 December 2014, Sairam Institute of technology, Chennai.",
    "Acted as Session Chair for International conference - ICMME 2015, Dept.of Mechanical Engineering , 2 & 3 April 2015, Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya, Kanchipuram.",
    "Acted as Session Chair for International Conference on Emerging Trends in Engineering Research - ICETER 2015, Vels University, Chennai.",
    "Acted as Session Chair for International Conference on Emerging Trends in Engineering Research - ICETER 2016, Vels University, Chennai.",
    "Acted as Session Chair for International Conference on Advances in Materials, Manufacturing & Applied Sciences-17 (ICAMMAS-17), Sri Sairam Institute of Technology, Chennai.",
    "Acted as Session Chair for International Conference on ICSRSBEGM17, Sri Sairam Engineering College, Chennai.",
    "Acted as Session Chair for International Conference on ICAME2018 - SRM Institute of Science and Technology, 22-24 March.",
    "Delivered topic on 'Design and development of Press Tools' in FDP organized by Anna University, 2010.",
    "Delivered topic on 'Jigs, Fixtures and their designs' in FDP organized by Dept. of Production Technology, MIT Campus, Anna University, 2013.",
    "Delivered lecture on 'Lean kitting assembly' in AICTE ATAL FDP at SEC Chennai, August 2021.",
    "Delivered lecture on 'Twisted fibre composites' in AICTE STTP at SIT Chennai, September 2020.",
    "Delivered lecture on 'documentation process for accreditation' in Margadarshan FDP at SASTRA University, December 2020.",
    "Delivered lecture on 'Writing Vision, Mission and articulation of Bloom's taxonomy' in AICTE-ISTE sponsored program, Salem, February 2022.",
    "Delivered lecture on 'Digital manufacturing' in FDP on Applications of Artificial Intelligence in Digital Manufacturing at NIT-Warangal, February 2022."
  ];

  const filteredRoles = academicRoles.filter(role =>
    role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Awards & Recognitions</h1>
        </div>
      </div>

      <main className="page-content">
        {/* Awards grid */}
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '20px' }}>Awards & Achievements</h2>
              
              <div className="cv-card-grid">
                {awards.map((award, index) => {
                  const isStanford = award.toLowerCase().includes('stanford');
                  return (
                    <div 
                      key={index} 
                      className="cv-card" 
                      style={{ 
                        borderLeft: isStanford ? '4px solid gold' : '4px solid var(--accent-color)',
                        backgroundColor: isStanford ? '#fffdf0' : 'white'
                      }}
                    >
                      <div className="cv-card-title">
                        {isStanford && '⭐ '}
                        {award}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery / Certificates */}
        <section className="content-section sec-4 grid-cols-2">
          <div className="section-container">
            <div className="content-column">
              <img src={img_4_0_0} alt="Award Presentation" className="content-image" />
            </div>
            <div className="content-column">
              <img src={img_4_1_0} alt="Award Certificate" className="content-image" />
            </div>
          </div>
        </section>

        {/* Memberships & Journal Reviewers */}
        <section className="content-section sec-memberships grid-cols-2" style={{ backgroundColor: '#f8fafc', padding: '40px 0' }}>
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Professional Memberships</h2>
              <ul className="page-list">
                {memberships.map((item, index) => (
                  <li key={index} className="list-item" style={{ fontWeight: '600', marginBottom: '8px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Journal Reviewer Roles</h2>
              <ul className="page-list">
                {reviewers.map((item, index) => (
                  <li key={index} className="list-item" style={{ fontStyle: 'italic', marginBottom: '8px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Searchable Session Chair & Resource Lectures */}
        <section className="content-section sec-roles grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Keynote Speaker & Session Chair Engagements</h2>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search speaking engagements, workshops, session chair roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredRoles.length} of {academicRoles.length} events
                </div>
              </div>

              {filteredRoles.length > 0 ? (
                <ul className="page-list">
                  {filteredRoles.map((item, index) => (
                    <li key={index} className="list-item" style={{ marginBottom: '10px' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-results">No academic roles found matching your search.</div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Photos Grid */}
        <section className="content-section sec-6 full-width">
          <div className="section-container">
            <h2 className="section-heading-2" style={{ textAlign: 'center', marginBottom: '20px' }}>Honorable Awards Gallery</h2>
            <div className="recognitions-grid">
              <div className="award-card">
                <img src="https://mech.sairam.edu.in/wp-content/uploads/sites/11/2018/08/sairam-mech-faculty-award12.jpg" alt="Best Professor Award" className="award-img" />
                <div className="award-overlay">
                  <p className="award-text">Received Best Professor award from Education Today Magazine on 13-11-2013.</p>
                </div>
              </div>
              
              <div className="award-card">
                <img src="https://mech.sairam.edu.in/wp-content/uploads/sites/11/2018/08/sairam-mech-faculty-award11.jpg" alt="Dr. Radhakrishnan Gold Medal Award" className="award-img" />
                <div className="award-overlay">
                  <p className="award-text">Received Dr.Radhakrishnan Gold Medal Award by Global Economic progress & Research Association on 20th August,2015 at Bengaluru</p>
                </div>
              </div>

              <div className="award-card">
                <img src="https://mech.sairam.edu.in/wp-content/uploads/sites/11/2018/08/sairam-mech-faculty-award13.jpg" alt="Best Case Study Award" className="award-img" />
                <div className="award-overlay">
                  <p className="award-text">Received Best Case Study Award For Our Publication In Industrial Engineering Journal On 55th National Convention 26-10-2013 at Nagpur.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section sec-7 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
            </div>
          </div>
        </section>

        <section className="content-section sec-8 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <img src={img_8_0_0} alt="Content Media" className="content-image" />
              <img src={img_8_0_1} alt="Content Media" className="content-image" />
              <img src={img_8_0_2} alt="Content Media" className="content-image" />
              <img src={img_8_0_3} alt="Content Media" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Recognitions;
