import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

// Import all pages
import Home from './home/Home';
import About from './about/About';
import Contact from './contact/Contact';
import Recognitions from './recognitions/Recognitions';
import Activities from './activities/Activities';
import ProgramsOrganized from './activities/programs-organized/ProgramsOrganized';
import ProgramsAttended from './activities/programs-attended/ProgramsAttended';
import Books from './publications/books/Books';
import Journals from './publications/journals/Journals';
import ClarivateAnalyticsSciJournals from './publications/journals/clarivate-analytics-sci-journals/ClarivateAnalyticsSciJournals';
import ScopusIndexedJournals from './publications/journals/scopus-indexed-journals/ScopusIndexedJournals';
import ChapterContribution from './publications/journals/chapter-contribution/ChapterContribution';
import NationalPublications from './publications/journals/national-publications/NationalPublications';
import OtherJournals from './publications/journals/other-journals/OtherJournals';
import Conference from './publications/conference/Conference';
import InternationalConference from './publications/conference/international-conference/InternationalConference';
import NationalConference from './publications/conference/national-conference/NationalConference';
import ResearchSupervisor from './research/research-supervisor/ResearchSupervisor';
import Funds from './research/funds/Funds';
import Patents from './research/patents/Patents';
import Phds from './research/phds/Phds';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/recognitions" element={<Recognitions />} />
        
        {/* Publications */}
        <Route path="/publications/books" element={<Books />} />
        <Route path="/publications/journals" element={<Journals />} />
        <Route path="/publications/journals/clarivate-analytics-sci-journals" element={<ClarivateAnalyticsSciJournals />} />
        <Route path="/publications/journals/scopus-indexed-journals" element={<ScopusIndexedJournals />} />
        <Route path="/publications/journals/chapter-contribution" element={<ChapterContribution />} />
        <Route path="/publications/journals/national-publications" element={<NationalPublications />} />
        <Route path="/publications/journals/other-journals" element={<OtherJournals />} />
        
        <Route path="/publications/conference" element={<Conference />} />
        <Route path="/publications/conference/international-conference" element={<InternationalConference />} />
        <Route path="/publications/conference/national-conference" element={<NationalConference />} />
        
        {/* Research */}
        <Route path="/research/research-supervisor" element={<ResearchSupervisor />} />
        <Route path="/research/funds" element={<Funds />} />
        <Route path="/research/patents" element={<Patents />} />
        <Route path="/research/phds" element={<Phds />} />
        
        {/* Activities */}
        <Route path="/activities" element={<Activities />} />
        <Route path="/activities/programs-organized" element={<ProgramsOrganized />} />
        <Route path="/activities/programs-attended" element={<ProgramsAttended />} />
        
        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
