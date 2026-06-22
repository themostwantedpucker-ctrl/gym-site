import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="logo" style={{ marginBottom: '15px' }}>
            <a href="#">AB <span>FITNESS</span></a>
          </div>
          <p style={{ color: 'var(--light-grey)', fontSize: '0.9rem' }}>
            Elite performance environments engineered for pure strength output.
          </p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#membership">Membership</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Newsletter</h4>
          <div className="newsletter">
            <form onSubmit={(e) => { e.preventDefault(); alert('Newsletter subscribed!'); }}>
              <input type="email" placeholder="Your Email" required />
              <button type="submit">→</button>
            </form>
          </div>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; 2026 AB Fitness First. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;