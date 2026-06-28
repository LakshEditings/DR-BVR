import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import cvData from '../../cv_data.json';
import img_1_0_0 from './img_83c117c4af.png';
import img_2_0_0 from './img_1208ae3223.png';
import img_2_1_0 from './img_9a4603ef31.png';
import img_3_0_0 from './img_02204c68c2.png';
import img_6_0_0 from './img_0fcc28d094.png';
import img_6_0_1 from './img_0745ba478c.png';
import img_6_0_2 from './img_c451be5ebb.png';

const Books = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const allBooks = cvData.books?.books || [];
  
  // Clean up and filter actual authored books
  const authoredBooks = allBooks.filter(book => 
    book.sno <= 41 && 
    book.title && 
    book.title.toLowerCase() !== 'revised 2018' &&
    book.title.toLowerCase() !== 'chennai  17' &&
    !book.title.toLowerCase().includes('referred') && 
    !book.title.toLowerCase().includes('references')
  );

  const univReferred = cvData.books?.univ_referred || [];

  const filteredAuthored = authoredBooks.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (book.publisher && book.publisher.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (book.year && book.year.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Books</h1>
        </div>
      </div>

      <main className="page-content">
        {/* Book Covers Section */}
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container" style={{ textAlign: 'center' }}>
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '20px' }}>Authored Book Covers</h2>
              <img src={img_1_0_0} alt="Book Cover 1" className="content-image" style={{ maxWidth: '280px', margin: '10px' }} />
              <img src={img_2_0_0} alt="Book Cover 2" className="content-image" style={{ maxWidth: '280px', margin: '10px' }} />
              <img src={img_2_1_0} alt="Book Cover 3" className="content-image" style={{ maxWidth: '280px', margin: '10px' }} />
              <img src={img_3_0_0} alt="Book Cover 4" className="content-image" style={{ maxWidth: '280px', margin: '10px' }} />
            </div>
          </div>
        </section>

        {/* Detailed Authored Books List */}
        <section className="content-section sec-2 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Complete List of Books Authored</h2>
              
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search authored books by title, publisher, year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <div className="search-meta">
                  Showing {filteredAuthored.length} of {authoredBooks.length} books
                </div>
              </div>

              {filteredAuthored.length > 0 ? (
                <div className="premium-table-wrapper">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th style={{ width: '60px' }}>S.No</th>
                        <th>Book Title</th>
                        <th>Publisher</th>
                        <th style={{ width: '120px' }}>Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAuthored.map((book, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td style={{ fontWeight: '500' }}>{book.title}</td>
                          <td>{book.publisher || 'N/A'}</td>
                          <td>{book.year || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no-results">No books found matching your search.</div>
              )}
            </div>
          </div>
        </section>

        {/* Referred Textbooks Section */}
        <section className="content-section sec-4 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2" style={{ marginBottom: '15px' }}>Referred Textbooks in Various Universities</h2>
              <p className="page-paragraph">The following are the referred textbooks in the various universities in India:</p>
              <div className="premium-table-wrapper">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>S.No</th>
                      <th>Book Title</th>
                      <th>University / Institution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {univReferred.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td style={{ fontWeight: '500' }}>{item.book}</td>
                        <td>{item.univ}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Connect Section */}
        <section className="content-section sec-5 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
            </div>
          </div>
        </section>

        <section className="content-section sec-6 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <img src={img_6_0_0} alt="Connect 1" className="content-image" />
              <img src={img_6_0_1} alt="Connect 2" className="content-image" />
              <img src={img_6_0_2} alt="Connect 3" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Books;
