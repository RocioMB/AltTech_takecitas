import React from 'react';
import logo from '../../assets/logo_64.png';

const Footer = () => (
  <div className="row mt-4">
    <div className="col-12">
      <div className="card text-white bg-secondary mb-3 shadow-sm">
        <div className="card-body py-2 px-3">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <a className="alert-link text-decoration-none d-flex align-items-center" href="https://alctech.com" target="_blank" rel="noreferrer" >
                <span className="fs-5 fw-bold mb-2">AlcTech 2026</span>
                <img src={logo} alt="AlcTech Logo" style={{ height: '48px', width: 'auto', 'margin-top': '15px' }} className="me-3 mt-1" />
              </a>
            </div>
            <div>
              <a className="alert-link text-decoration-none" href="mailto:info@alctech.com">
                <i className="bi bi-envelope me-2"></i>
                info@alctech.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Footer;