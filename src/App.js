import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Bienvenida from './pages/Bienvenida';
import Login from './pages/login';
import Alerta from './pages/alerta';
import Recursos from './pages/recursos';
import Seguimiento from './pages/seguimiento';
import Docentes from './pages/docentes';
import Estudiantes from './pages/estudiantes';
import Padres from './pages/padres';
import Reporte from './pages/reporte';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Bienvenida />} />
        <Route path="/login" element={<Login />} />
        <Route path="/alerta" element={<Alerta />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/seguimiento" element={<Seguimiento />} />
        <Route path="/docentes" element={<Docentes />} />
        <Route path="/estudiantes" element={<Estudiantes />} />
        <Route path="/padres" element={<Padres />} />
        <Route path="/reporte" element={<Reporte />} />
      </Routes>
    </Router>
  );
}

export default App;
