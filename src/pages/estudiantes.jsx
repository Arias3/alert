import React from 'react';
import './estudiantes.css';
import logo from '../assets/logo.png';
import { FiMenu, FiArrowLeft } from 'react-icons/fi';
import { FaExclamationTriangle, FaClipboardList, FaBook } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Estudiantes() {
  const navigate = useNavigate();
  const handleBack = () => window.history.back();
  return (
    <div className="lg-bg">
      <div className="lg-card">
        <div className="lg-card-top">
          <button className="lg-back" aria-label="Regresar" onClick={handleBack}>
            <FiArrowLeft size={32} />
          </button>
        </div>
        <img src={logo} alt="Logo" className="lg-logo" />
        <h2 className="lg-title">Panel Estudiante</h2>
        <div className="est-btns">
          <button className="est-btn est-alerta" onClick={() => navigate('/alerta')}>
            <FaExclamationTriangle size={22} style={{marginRight:8}} /> Generar alerta
          </button>
          <button className="est-btn est-reportes" onClick={() => navigate('/reporte')}>
            <FaClipboardList size={22} style={{marginRight:8}} /> Mis reportes
          </button>
          <button className="est-btn est-recursos" onClick={() => navigate('/recursos')}>
            <FaBook size={22} style={{marginRight:8}} /> Recursos
          </button>
        </div>
      </div>
    </div>
  );
}

export default Estudiantes;
