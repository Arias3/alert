import React, { useState } from 'react';
import './docentes.css';
import logo from '../assets/logo.png';
import { FiMenu, FiArrowLeft } from 'react-icons/fi';
import { FaClipboardList, FaChartBar, FaUserCheck, FaBook } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Docentes() {
  const navigate = useNavigate();
  React.useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);
  const [showStats, setShowStats] = useState(false);
  const handleBack = () => window.history.back();

  // Obtener reportes reales
  const getReportes = () => {
    const local = localStorage.getItem('reportes');
    return local ? JSON.parse(local) : require('../data/reportes').reportes;
  };
  // Estadísticas calculadas
  const reportes = getReportes();
  const total = reportes.length;
  const estados = { resuelto: 0, 'en revisión': 0, pendiente: 0 };
  const lugares = {};
  reportes.forEach(r => {
    if (estados[r.estado] !== undefined) estados[r.estado]++;
    if (r.lugar) {
      lugares[r.lugar] = (lugares[r.lugar] || 0) + 1;
    }
  });
  const porcentajeResueltos = total > 0 ? Math.round((estados['resuelto'] / total) * 100) : 0;

  // Para mostrar los lugares más frecuentes
  const lugaresSorted = Object.entries(lugares).sort((a,b) => b[1]-a[1]).slice(0,5);

  return (
    <div className="dc-bg">
      <div className="dc-card">
        <div className="dc-card-top">
          <button className="dc-back" aria-label="Regresar" onClick={handleBack}>
            <FiArrowLeft size={32} />
          </button>
        </div>
        <img src={logo} alt="Logo" className="dc-logo" />
        <h2 className="dc-title">Panel Docente</h2>
        <div className="dc-btns">
          <button className="dc-btn dc-reportes" onClick={() => navigate('/reporte')}>
            <FaClipboardList size={22} style={{marginRight:8}} /> Reportes
          </button>
          <button className="dc-btn dc-estadisticas" onClick={() => setShowStats(true)}>
            <FaChartBar size={22} style={{marginRight:8}} /> Estadísticas
          </button>
          <button className="dc-btn dc-seguimiento" onClick={() => navigate('/seguimiento')}>
            <FaUserCheck size={22} style={{marginRight:8}} /> Seguimiento
          </button>
          <button className="dc-btn dc-recursos" onClick={() => navigate('/recursos')}>
            <FaBook size={22} style={{marginRight:8}} /> Recursos
          </button>
        </div>
      </div>
    {showStats && (
      <div className="dc-dialog-bg">
        <div className="dc-dialog">
          <h3 className="dc-dialog-title">Dashboard de Estadísticas</h3>
          <div className="dc-stats-section">
            <div className="dc-stats-row">
              <div className="dc-stats-card" style={{background:'#22c55e'}}>
                <div className="dc-stats-label">Resueltos</div>
                <div className="dc-stats-value">{estados['resuelto']}</div>
              </div>
              <div className="dc-stats-card" style={{background:'#2563eb'}}>
                <div className="dc-stats-label">En revisión</div>
                <div className="dc-stats-value">{estados['en revisión']}</div>
              </div>
              <div className="dc-stats-card" style={{background:'#fbbf24'}}>
                <div className="dc-stats-label">Pendientes</div>
                <div className="dc-stats-value">{estados['pendiente']}</div>
              </div>
            </div>
            <div className="dc-bar-section">
              <div className="dc-bar-title">Reportes por lugar</div>
              <div className="dc-bar-chart">
                {lugaresSorted.map(([lugar, count], idx) => (
                  <div className="dc-bar-item" key={lugar}>
                    <span>{lugar}</span>
                    <div className="dc-bar" style={{width: `${Math.max(20, Math.round((count/total)*100))}%`, background: ['#2563eb','#22c55e','#fbbf24','#e11d48','#312e81'][idx%5]}}>{count}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dc-total-section">
              <div className="dc-total-title">Total de casos ingresados</div>
              <div className="dc-total-value">{total}</div>
            </div>
            <div className="dc-reduccion-section">
              <div className="dc-reduccion-title">Porcentaje de casos resueltos</div>
              <div className="dc-reduccion-value" style={{color:'#22c55e',fontWeight:'bold',fontSize:'1.2rem'}}>{porcentajeResueltos}%</div>
            </div>
          </div>
          <button className="dc-btn dc-btn-close" onClick={() => setShowStats(false)}>Cerrar</button>
        </div>
      </div>
    )}
    </div>
  );
}

export default Docentes;
