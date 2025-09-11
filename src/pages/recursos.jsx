
import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { FiMenu, FiArrowLeft } from 'react-icons/fi';
import './recursos.css';
import { FaPhoneAlt, FaBook, FaUserFriends } from 'react-icons/fa';

const contactos = [
  {
    nombre: 'Diana Perez',
    titulo: 'Psicóloga',
    telefono: '3242937581',
    correo: 'diana@edu.co',
    foto: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    nombre: 'Carlos Gómez',
    titulo: 'Orientador',
    telefono: '3124567890',
    correo: 'carlos@edu.co',
    foto: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    nombre: 'Ana Torres',
    titulo: 'Trabajadora Social',
    telefono: '3109876543',
    correo: 'ana@edu.co',
    foto: 'https://randomuser.me/api/portraits/women/68.jpg'
  },
  {
    nombre: 'Luis Martínez',
    titulo: 'Coordinador de Convivencia',
    telefono: '3001234567',
    correo: 'luis@edu.co',
    foto: 'https://randomuser.me/api/portraits/men/65.jpg'
  }
];

const articulos = [
  {
    titulo: 'Cómo prevenir y actuar frente al acoso escolar en los entornos educativos',
    url: 'https://www.mineducacion.gov.co/portal/salaprensa/Comunicados/423735:Como-prevenir-y-actuar-frente-al-acoso-escolar-en-los-entornos-educativos',
    img: 'https://imagenes.elpais.com/resizer/v2/YL6OKVVDMBDODLFBNDT663752E.jpg?auth=5435c0ad55d2c1e5066ff065370855cef84159762b7a18ebd4a7a951f8e226da&width=1200 '
  },
  {
    titulo: 'Acoso escolar: Qué es y como ponerle fin',
    url: 'https://www.unicef.org/parenting/es/cuidado-infantil/acoso-escolar',
    img: 'https://www.unicef.org/parenting/sites/unicef.org.parenting/files/styles/hero_extended/public/UN0220910_0.jpg.webp?itok=ieGrR5n6'
  },
  {
    titulo: 'Violencia y acoso escolar: la UNESCO reclama una mejor protección de los estudiantes',
    url: 'https://www.unesco.org/es/articles/violencia-y-acoso-escolar-la-unesco-reclama-una-mejor-proteccion-de-los-estudiantes',
    img: 'https://www.unesco.org/sites/default/files/styles/paragraph_medium_desktop/article/2024-11/shutterstock_1464948137%20CHARAN%20RATTANASUPPHASIRI.jpg.webp?itok=AY-HAnRd'
  },
  {
    titulo: 'El bullying: una mirada desde los niños y las niñas',
    url: 'http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S1692-715X2023000300100',
    img: 'https://www.segurilatam.com/wp-content/uploads/sites/5/2024/01/stop-bullying-letrero.jpg '
  }
];

function Recursos() {
  const [showDialog, setShowDialog] = useState(false);
  const [showArticulos, setShowArticulos] = useState(false);
  const handleBack = () => window.history.back();

  return (
    <div className="rc-bg">
      <div className="rc-card">
        <div className="rc-card-top">
          <button className="rc-back" aria-label="Regresar" onClick={handleBack}>
            <FiArrowLeft size={32} />
          </button>
        </div>
        <img src={logo} alt="Logo" className="rc-logo" />
        <h2 className="rc-title">Recursos</h2>
        <div className="rc-btns">
          <button className="rc-btn rc-lineas" onClick={() => setShowDialog(true)}>
            <FaPhoneAlt size={22} style={{marginRight:8}} /> Líneas de atención
          </button>
          <button className="rc-btn rc-material" onClick={() => setShowArticulos(true)}>
            <FaBook size={22} style={{marginRight:8}} /> Material educativo
          </button>
        </div>
      </div>
      {showDialog && (
        <div className="rc-dialog-bg">
          <div className="rc-dialog">
            <h3 className="rc-dialog-title">Contactos de atención</h3>
            <div className="rc-contact-list">
              {contactos.map((c, i) => (
                <div className="rc-contact-card" key={i}>
                  <div className="rc-contact-foto">
                    <img src={c.foto} alt={c.nombre} />
                  </div>
                  <div className="rc-contact-info">
                    <div className="rc-contact-nombre">{c.nombre}</div>
                    <div className="rc-contact-titulo">{c.titulo}</div>
                    <div className="rc-contact-tel">Tel: {c.telefono}</div>
                    <div className="rc-contact-correo">Correo: {c.correo}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="rc-btn rc-btn-close" onClick={() => setShowDialog(false)}>Cerrar</button>
          </div>
        </div>
      )}
      {showArticulos && (
        <div className="rc-dialog-bg">
          <div className="rc-dialog">
            <h3 className="rc-dialog-title">Material educativo</h3>
            <div className="rc-articulo-list">
              {articulos.map((a, i) => (
                <div className="rc-articulo-card" key={i} onClick={() => window.open(a.url, '_blank')} style={{cursor:'pointer'}}>
                  <div className="rc-articulo-img">
                    <img src={a.img} alt={a.titulo} />
                  </div>
                  <div className="rc-articulo-info">
                    <div className="rc-articulo-titulo">{a.titulo}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="rc-btn rc-btn-close" onClick={() => setShowArticulos(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recursos;
