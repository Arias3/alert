import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './alerta.css';
import { FiMenu, FiArrowLeft } from 'react-icons/fi';

const tiposAcoso = [
  'Verbal',
  'Físico',
  'Cibernético',
  'Exclusión',
  'Sexual',
  'Psicológico',
  'Racial',
  'Social',
  'Otros'
];

function Alerta() {
  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);
  const [tipo, setTipo] = useState('');
  const [lugar, setLugar] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [showCancel, setShowCancel] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleImagen = (e) => {
    setImagen(e.target.files[0]);
  };

  const handleCancelar = (e) => {
    e.preventDefault();
    setShowCancel(true);
  };

  const confirmCancelar = () => {
    setShowCancel(false);
    navigate('/estudiantes');
  };

  const handleEnviar = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!tipo) newErrors.tipo = 'Selecciona el tipo de acoso.';
    if (!lugar.trim()) newErrors.lugar = 'El lugar es obligatorio.';
    if (!descripcion.trim()) newErrors.descripcion = 'La descripción es obligatoria.';
    if (!fecha) newErrors.fecha = 'Selecciona la fecha.';
    if (!hora) newErrors.hora = 'Selecciona la hora.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      // Crear nuevo reporte
      const local = localStorage.getItem('reportes');
      const reportes = local ? JSON.parse(local) : [];
      const nuevoReporte = {
        id: reportes.length > 0 ? Math.max(...reportes.map(r => r.id)) + 1 : 1,
        fecha,
        hora,
        tipo,
        estado: 'pendiente',
        lugar,
        descripcion,
        responsable: 'Anónimo',
        imagen: imagen ? imagen.name : '',
      };
      localStorage.setItem('reportes', JSON.stringify([...reportes, nuevoReporte]));
      setShowSuccess(true);
    }
  };

  const confirmSuccess = () => {
    setShowSuccess(false);
    navigate('/estudiantes');
  };

  return (
    <div className="al-bg">
      <div className="al-card">
        <div className="al-card-top">
          <button className="al-back" aria-label="Regresar" onClick={() => window.history.back()}>
            <FiArrowLeft size={32} />
          </button>
        </div>
        <h2 className="al-title">Nuevo Reporte</h2>
        <form className="al-form" onSubmit={handleEnviar}>
          <div className="al-field">
            <label>Tipo de acoso</label>
            <select value={tipo} onChange={e => setTipo(e.target.value)} className="al-input">
              <option value="">Selecciona tipo</option>
              {tiposAcoso.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.tipo && <span className="al-error">{errors.tipo}</span>}
          </div>
          <div className="al-field">
            <label>Lugar</label>
            <input type="text" value={lugar} onChange={e => setLugar(e.target.value)} className="al-input" />
            {errors.lugar && <span className="al-error">{errors.lugar}</span>}
          </div>
          <div className="al-field">
            <label>Descripción</label>
            <textarea value={descripcion} onChange={e => setDescripcion(e.target.value)} className="al-input" rows={3} />
            {errors.descripcion && <span className="al-error">{errors.descripcion}</span>}
          </div>
          <div className="al-field">
            <label>Imagen (opcional)</label>
            <input type="file" accept="image/*" onChange={handleImagen} className="al-input" />
          </div>
          <div className="al-field al-row">
            <div>
              <label>Fecha</label>
              <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} className="al-input" />
              {errors.fecha && <span className="al-error">{errors.fecha}</span>}
            </div>
            <div>
              <label>Hora</label>
              <input type="time" value={hora} onChange={e => setHora(e.target.value)} className="al-input" />
              {errors.hora && <span className="al-error">{errors.hora}</span>}
            </div>
          </div>
          <div className="al-btns">
            <button type="button" className="al-btn al-btn-cancel" onClick={handleCancelar}>Cancelar</button>
            <button type="submit" className="al-btn">Enviar</button>
          </div>
        </form>
      </div>
      {showCancel && (
        <div className="al-dialog-bg">
          <div className="al-dialog">
            <p>¿Seguro que deseas cancelar el reporte?</p>
            <div className="al-dialog-btns">
              <button className="al-btn al-btn-cancel" onClick={confirmCancelar}>Sí, cancelar</button>
              <button className="al-btn" onClick={() => setShowCancel(false)}>No</button>
            </div>
          </div>
        </div>
      )}
      {showSuccess && (
        <div className="al-dialog-bg">
          <div className="al-dialog">
            <p>¡Reporte enviado correctamente!</p>
            <div className="al-dialog-btns">
              <button className="al-btn" onClick={confirmSuccess}>OK</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Alerta;
