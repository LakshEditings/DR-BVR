import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import cvData from '../../cv_data.json';
import img_2_0_0 from './img_0fcc28d094.png';
import img_2_0_1 from './img_0745ba478c.png';
import img_2_0_2 from './img_63d40e02a2.png';
import img_2_0_3 from './img_c451be5ebb.png';

const Patents = () => {
  const patents = cvData.patents || [];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Patents</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-0 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Patents Details</h2>
              <p className="page-paragraph" style={{ marginBottom: '24px' }}>
                Intellectual property, utility, and design patents published and granted:
              </p>

              <div className="premium-table-wrapper">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>S.No</th>
                      <th>Patent Title / Invention</th>
                      <th>Type</th>
                      <th>Patent Number</th>
                      <th>Date / Details</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Add hardcoded ones if not in list, or just render all from json */}
                    <tr style={{ backgroundColor: '#faf5ff' }}>
                      <td>1</td>
                      <td style={{ fontWeight: '600' }}>Multi purpose agriculture vehicle</td>
                      <td>Utility Patent</td>
                      <td>202041049410</td>
                      <td>2020</td>
                      <td>
                        <span className="status-badge ongoing">In Progress</span>
                      </td>
                    </tr>
                    {patents.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 2}</td>
                        <td style={{ fontWeight: '600' }}>{item.title}</td>
                        <td>{item.type}</td>
                        <td>{item.number}</td>
                        <td>{item.date}</td>
                        <td>
                          <span className="status-badge awarded">Granted</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
            </div>
          </div>
        </section>

        <section className="content-section sec-2 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <img src={img_2_0_0} alt="Content Media" className="content-image" />
              <img src={img_2_0_1} alt="Content Media" className="content-image" />
              <img src={img_2_0_2} alt="Content Media" className="content-image" />
              <img src={img_2_0_3} alt="Content Media" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Patents;
