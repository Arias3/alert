import React, { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
import './padres.css';
import logo from '../assets/logo.png';
import { FiMenu, FiArrowLeft } from 'react-icons/fi';
import { FaClipboardList, FaPhoneAlt, FaBook } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Padres() {
  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);
  const handleBack = () => window.history.back();
  return (
    <div className="pd-bg">
      <div className="pd-card">
        <div className="pd-card-top">
          <button className="pd-back" aria-label="Regresar" onClick={handleBack}>
            <FiArrowLeft size={32} />
          </button>
        </div>
        <img src={logo} alt="Logo" className="pd-logo" />
        <h2 className="pd-title">Panel Acudiente</h2>
        <div className="pd-btns">
          <button className="pd-btn pd-reportes" onClick={() => navigate('/reporte')}>
            <FaClipboardList size={22} style={{marginRight:8}} /> Reportes
          </button>
          <button className="pd-btn pd-recursos" onClick={() => navigate('/recursos')}>
            <FaBook size={22} style={{marginRight:8}} /> Recursos
          </button>
        </div>
      </div>
    </div>
  );
}

export default Padres;
