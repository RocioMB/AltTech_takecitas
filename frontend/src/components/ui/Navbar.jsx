import React from 'react';
import logo from '../../assets/logo_64.png';

const Navbar = ({ user, onLogout, onLoginClick }) => (
  <nav className="navbar navbar-dark bg-primary rounded shadow mb-4 p-2 px-3 d-flex justify-content-between align-items-center">
    <div className="navbar-brand mb-0 h1 d-flex align-items-center">
      <span className="fw-bold mb-2">AlcTech</span>
      <a href="#"><img src={logo} alt="AlcTech Logo" style={{ height: '32px', width: 'auto' }} className="me-2" /></a>
      {/* {user && (
        <small className="badge bg-light text-dark ms-2 fw-normal" style={{ fontSize: '0.7em' }}>
          {user.rol}
        </small>
      )} */}
    </div>
    <div>
       {user ? (
         <>
           <span className="text-white me-3 d-none d-sm-inline">Hola, {user.nombre}</span>
           <button className="btn btn-sm btn-outline-light" onClick={onLogout}>Salir</button>
         </>
       ) : (
         <button className="btn btn-sm btn-light text-primary fw-bold" onClick={onLoginClick}>
            <i className="bi bi-person-circle me-1"></i> Entrar / Registro
         </button>
       )}
    </div>
  </nav>
);
export default Navbar;