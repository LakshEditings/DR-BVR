import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import img_2_0_0 from './img_0fcc28d094.png';

const Journals = () => {
  const journalCategories = [
    {
      title: "Clarivate Analytics / SCI Journals",
      desc: "High-impact international journals listed in Clarivate Analytics and Science Citation Index (SCI).",
      path: "/publications/journals/clarivate-analytics-sci-journals",
      count: "28 Papers"
    },
    {
      title: "Scopus Indexed Journals",
      desc: "Peer-reviewed research articles indexed in the Scopus international bibliographic database.",
      path: "/publications/journals/scopus-indexed-journals",
      count: "70 Papers"
    },
    {
      title: "Chapter Contribution",
      desc: "Research book chapters published in collaboration with global scientific publishers.",
      path: "/publications/journals/chapter-contribution",
      count: "7 Chapters"
    },
    {
      title: "National Publications",
      desc: "Articles and research papers published in leading Indian national journals.",
      path: "/publications/journals/national-publications",
      count: "6 Papers"
    },
    {
      title: "Other Journals",
      desc: "Other quality peer-reviewed international and domestic research journal publications.",
      path: "/publications/journals/other-journals",
      count: "40 Papers"
    }
  ];

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-banner">
        <div className="banner-overlay">
          <h1 className="banner-title">Journals</h1>
        </div>
      </div>

      <main className="page-content">
        <section className="content-section sec-1 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h2 className="section-heading-2">Journal Publication Categories</h2>
              <p className="page-paragraph">
                Explore the research publications of Dr. B. Vijaya Ramnath categorized by listing and indexing databases.
              </p>
              
              <div className="cards-grid">
                {journalCategories.map((cat, idx) => (
                  <Link to={cat.path} key={idx} className="nav-card">
                    <div>
                      <h3 className="nav-card-title">{cat.title}</h3>
                      <p className="nav-card-desc">{cat.desc}</p>
                    </div>
                    <div className="nav-card-footer">
                      <span>View Publications ({cat.count})</span> →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section sec-2 grid-cols-1">
          <div className="section-container">
            <div className="content-column">
              <h3 className="section-heading-3">Get Connected:</h3>
              <img src={img_2_0_0} alt="Content Media" className="content-image" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Journals;
