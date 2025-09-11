import React, { useState, useEffect } from 'react';
import { reportes as reportesData } from '../data/reportes';
import { useNavigate } from 'react-router-dom';
import './login.css';
import logo from '../assets/logo.png';
import { FiMenu } from 'react-icons/fi';

const roles = [
  'Estudiante',
  'Docente',
  'Acudiente'
];

function Login() {
  useEffect(() => {
    if (!localStorage.getItem('reportes')) {
      localStorage.setItem('reportes', JSON.stringify(reportesData));
    }
  }, []);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [rol, setRol] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleAnonimo = () => {
    if (!rol) {
      setErrors({ rol: 'Selecciona un rol para continuar como anónimo.' });
      return;
    }
    if (rol === 'Estudiante') {
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userRole', rol);
      navigate('/estudiantes');
    } else {
      setErrors({ rol: 'Solo los estudiantes pueden ingresar como anónimo.' });
    }
  };

  const handleIngresar = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!correo.trim()) newErrors.correo = 'El correo es obligatorio.';
    else if (!validateEmail(correo)) newErrors.correo = 'Correo inválido.';
    if (!rol) newErrors.rol = 'Selecciona un rol.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userRole', rol);
      if (rol === 'Estudiante') {
        navigate('/estudiantes');
      } else if (rol === 'Docente') {
        navigate('/docentes');
      } else if (rol === 'Acudiente') {
        navigate('/padres');
      } else {
        alert('Ingreso exitoso');
      }
    }
  };

  return (
    <div className="lg-bg">
      <div className="lg-card">
        <img src={logo} alt="Logo" className="lg-logo" />
        <h2 className="lg-title">Registro</h2>
        <form className="lg-form" onSubmit={handleIngresar}>
          <div className="lg-field">
            <label>Nombre</label>
            <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} className="lg-input" />
            {errors.nombre && <span className="lg-error">{errors.nombre}</span>}
          </div>
          <div className="lg-field">
            <label>Correo</label>
            <input type="email" value={correo} onChange={e => setCorreo(e.target.value)} className="lg-input" />
            {errors.correo && <span className="lg-error">{errors.correo}</span>}
          </div>
          <div className="lg-field">
            <label>Rol</label>
            <select value={rol} onChange={e => setRol(e.target.value)} className="lg-input">
              <option value="">Selecciona un rol</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.rol && <span className="lg-error">{errors.rol}</span>}
          </div>
          <div className="lg-btns">
            <button type="button" className="lg-btn lg-btn-alt" onClick={handleAnonimo}>Ingresar como anónimo</button>
            <button type="submit" className="lg-btn">Ingresar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
