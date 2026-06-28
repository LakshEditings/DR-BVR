import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
// Import brand logo from the local components folder
import brandLogo from './img_5ec318d1fa.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Publications',
      path: '/publications/books',
      children: [
        { name: 'Books Published', path: '/publications/books' },
        { name: 'Clarivate SCI Journals', path: '/publications/journals/clarivate-analytics-sci-journals' },
        { name: 'Scopus Indexed Journals', path: '/publications/journals/scopus-indexed-journals' },
        { name: 'Chapter Contribution', path: '/publications/journals/chapter-contribution' },
        { name: 'National Publications', path: '/publications/journals/national-publications' },
        { name: 'Other Journals', path: '/publications/journals/other-journals' },
        { name: 'International Conference', path: '/publications/conference/international-conference' },
        { name: 'National Conference', path: '/publications/conference/national-conference' }
      ]
    },
    {
      name: 'Research',
      path: '/research/research-supervisor',
      children: [
        { name: 'Research Supervisor', path: '/research/research-supervisor' },
        { name: 'Funds', path: '/research/funds' },
        { name: 'Patents', path: '/research/patents' },
        { name: 'PhDs', path: '/research/phds' }
      ]
    },
    {
      name: 'Activities',
      path: '/activities',
      children: [
        { name: 'Activities Landing', path: '/activities' },
        { name: 'Programs Organized', path: '/activities/programs-organized' },
        { name: 'Programs Attended', path: '/activities/programs-attended' }
      ]
    },
    { name: 'Recognitions', path: '/recognitions' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand Logo & Title */}
        <Link to="/" className="navbar-brand">
          <img src={brandLogo} alt="BVR Logo" className="navbar-logo" />
          <span className="navbar-title">BVR</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="nav-menu desktop-nav">
          {navLinks.map((link) => {
            if (link.children) {
              const isChildActive = link.children.some(c => location.pathname === c.path);
              return (
                <li key={link.name} className={`nav-item dropdown ${isChildActive ? 'active' : ''}`}>
                  <span className="dropdown-trigger">
                    {link.name} <ChevronDown size={14} className="dropdown-icon" />
                  </span>
                  <ul className="dropdown-menu">
                    {link.children.map((sublink) => (
                      <li key={sublink.name} className="dropdown-item">
                        <Link 
                          to={sublink.path} 
                          className={`dropdown-link ${location.pathname === sublink.path ? 'active' : ''}`}
                        >
                          {sublink.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }

            return (
              <li key={link.name} className="nav-item">
                <Link 
                  to={link.path} 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => {
            if (link.children) {
              const isChildActive = link.children.some(c => location.pathname === c.path);
              const isDropdownOpen = activeDropdown === link.name;
              return (
                <li key={link.name} className="mobile-nav-item dropdown">
                  <div className="mobile-dropdown-trigger" onClick={() => toggleDropdown(link.name)}>
                    <span className={isChildActive ? 'active-text' : ''}>{link.name}</span>
                    <ChevronDown size={18} className={`dropdown-icon ${isDropdownOpen ? 'rotate' : ''}`} />
                  </div>
                  <ul className={`mobile-dropdown-menu ${isDropdownOpen ? 'open' : ''}`}>
                    {link.children.map((sublink) => (
                      <li key={sublink.name} className="mobile-dropdown-item">
                        <Link 
                          to={sublink.path} 
                          className={location.pathname === sublink.path ? 'active' : ''}
                        >
                          {sublink.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }

            return (
              <li key={link.name} className="mobile-nav-item">
                <Link 
                  to={link.path} 
                  className={location.pathname === link.path ? 'active' : ''}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
