import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './reportes.css';
import { FiArrowLeft } from 'react-icons/fi';
import { reportes as reportesData } from '../data/reportes';


const estadoInfo = {
  'en revisión': { color: '#2563eb', progress: 66 },
  'pendiente': { color: '#fbbf24', progress: 33 },
  'resuelto': { color: '#22c55e', progress: 100 },
};

function getReportes() {
  const local = localStorage.getItem('reportes');
  return local ? JSON.parse(local) : reportesData;
}

function Reporte() {
  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);
  const reportes = getReportes();
  return (
    <div className="rp-bg">
      <div className="rp-header">
        <button className="rp-back" aria-label="Regresar" onClick={() => window.history.back()}>
          <FiArrowLeft size={32} />
        </button>
        <h2 className="rp-title">REPORTES</h2>
      </div>
      <div className="rp-list">
        {reportes.map((r) => (
          <div className="rp-card" key={r.id}>
            <div className="rp-card-title">Reporte #{r.id}</div>
            <div className="rp-card-fecha">Fecha: {r.fecha} | Hora: {r.hora}</div>
            <div className="rp-card-fecha">Tipo: {r.tipo}</div>
            <div className="rp-card-fecha">Lugar: {r.lugar}</div>
            <div className="rp-card-fecha">Responsable: {r.responsable}</div>
            <div className="rp-card-fecha">Descripción: {r.descripcion}</div>
            <div className="rp-card-bar">
              <div className="rp-bar-bg">
                <div
                  className="rp-bar-fill"
                  style={{ width: `${estadoInfo[r.estado]?.progress || 0}%`, background: estadoInfo[r.estado]?.color || '#ccc' }}
                ></div>
              </div>
              <span className="rp-card-estado" style={{ color: estadoInfo[r.estado]?.color || '#333' }}>{r.estado}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reporte;
