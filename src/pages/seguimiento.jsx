import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { reportes as reportesData } from '../data/reportes';
import './seguimiento.css';
import { FiArrowLeft } from 'react-icons/fi';

const estadoOptions = ['pendiente', 'en revisión', 'resuelto'];

function Seguimiento() {
  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);
  const [selectedId, setSelectedId] = useState('');
  const [editData, setEditData] = useState(null);
  const [reportes, setReportes] = useState(() => {
    const local = localStorage.getItem('reportes');
    return local ? JSON.parse(local) : reportesData;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const handleSelect = (e) => {
    const id = parseInt(e.target.value);
    setSelectedId(id);
    const reporte = reportes.find((r) => r.id === id);
    setEditData({ ...reporte });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
    setIsEditing(true);
  };

  const handleSave = () => {
    const updated = reportes.map((r) => (r.id === selectedId ? { ...editData } : r));
    setReportes(updated);
    localStorage.setItem('reportes', JSON.stringify(updated));
    setIsEditing(false);
    setShowDialog(true);
  };

  const handleDialogOk = () => {
    setShowDialog(false);
    window.history.back();
  };

  return (
    <div className="rp-bg">
      <div className="rp-header">
        <button className="rp-back" aria-label="Regresar" onClick={() => window.history.back()}>
          <FiArrowLeft size={32} />
        </button>
        <h2 className="rp-title">SEGUIMIENTO DE REPORTES</h2>
      </div>
      <div className="rp-list">
        <label htmlFor="caso-select" className="rp-card-subtitle">Selecciona el número de caso:</label>
        <select id="caso-select" value={selectedId} onChange={handleSelect} className="rp-card-fecha">
          <option value="">-- Selecciona --</option>
          {reportes.map((r) => (
            <option key={r.id} value={r.id}>Reporte #{r.id}</option>
          ))}
        </select>
        {editData && (
          <form className="rp-card" style={{ marginTop: 24 }}>
            <div className="rp-card-title">Reporte #{editData.id}</div>
            <div className="rp-card-fecha">Tipo de acoso:
              <select name="tipo" value={editData.tipo || ''} onChange={handleChange}>
                <option value="">Selecciona tipo</option>
                <option value="Verbal">Verbal</option>
                <option value="Físico">Físico</option>
                <option value="Cibernético">Cibernético</option>
                <option value="Exclusión">Exclusión</option>
                <option value="Sexual">Sexual</option>
                <option value="Psicológico">Psicológico</option>
                <option value="Racial">Racial</option>
                <option value="Social">Social</option>
                <option value="Otros">Otros</option>
              </select>
            </div>
            <div className="rp-card-fecha">Lugar: <input type="text" name="lugar" value={editData.lugar || ''} onChange={handleChange} /></div>
            <div className="rp-card-fecha">Descripción:
              <textarea name="descripcion" value={editData.descripcion || ''} onChange={handleChange} rows={2} style={{ width: '100%', resize: 'vertical', marginLeft: 8, borderRadius: 8, border: '1px solid #cbd5e1', background: '#f8fafc', fontFamily: 'Nunito', fontSize: '1rem', padding: '6px 10px' }} />
            </div>
            <div className="rp-card-fecha">Fecha: <input type="date" name="fecha" value={editData.fecha || ''} onChange={handleChange} /></div>
            <div className="rp-card-fecha">Hora: <input type="time" name="hora" value={editData.hora || ''} onChange={handleChange} /></div>
            <div className="rp-card-fecha">Responsable: <input type="text" name="responsable" value={editData.responsable || ''} onChange={handleChange} /></div>
            <div className="rp-card-fecha">Estado:
              <select name="estado" value={editData.estado} onChange={handleChange}>
                {estadoOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="rp-card-fecha">Imagen:
              <input type="file" name="imagen" accept="image/*" onChange={e => setEditData(prev => ({ ...prev, imagen: e.target.files[0] }))} style={{ marginLeft: 8 }} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <button type="button" className="rp-back" onClick={handleSave} disabled={!isEditing}>Guardar</button>
            </div>
          </form>
        )}
      </div>
      {showDialog && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#fff', borderRadius: 18, boxShadow: '0 2px 8px #0001', padding: 32, minWidth: 260, textAlign: 'center', maxWidth: 400
          }}>
            <div style={{ color: '#2563eb', fontWeight: 800, fontSize: '1.2rem', marginBottom: 18 }}>
              ¡Reporte actualizado correctamente!
            </div>
            <button
              style={{
                background: '#2563eb', color: '#fff', fontWeight: 800, fontSize: '1rem', padding: '10px 22px', borderRadius: 16, border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px #0001', marginTop: 8
              }}
              onClick={handleDialogOk}
            >OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Seguimiento;
