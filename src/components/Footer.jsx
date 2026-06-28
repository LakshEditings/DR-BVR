import React from 'react';
import { Linkedin, Twitter, Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top: Connect section */}
        <div className="footer-connect">
          <h3 className="connect-title">Get Connected</h3>
          <div className="connect-buttons">
            <a href="mailto:vijayramanthb@gmail.com" className="connect-btn email-btn">
              <Mail size={18} /> <span>E-Mail</span>
            </a>
          </div>
        </div>

        {/* Middle: Social Icons */}
        <div className="footer-socials">
          <a 
            href="https://www.linkedin.com/in/dr-b-vijaya-ramnath-5bb11542/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link linkedin"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a 
            href="https://twitter.com/vijayaramnath2" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link twitter"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
          <a 
            href="https://www.facebook.com/dr.vijayaramnath" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link facebook"
            aria-label="Facebook"
          >
            <Facebook size={20} />
          </a>
          <a 
            href="https://www.instagram.com/vijayaramnath/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link instagram"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
        </div>

        {/* Bottom: Copyright */}
        <div className="footer-copyright">
          <p>&copy; {currentYear} Dr. B. Vijaya Ramnath. All Rights Reserved.</p>
          <p className="footer-powered">Replicated with React</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
