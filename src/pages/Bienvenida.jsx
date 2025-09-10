
import React from 'react';
import './bienv.css';
import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';

export default function Bienvenida() {
    const navigate = useNavigate();
    const handleContinue = () => {
        navigate('/login');
    };

    return (
        <div className="bv-bg">
            <div className="bv-card">
                <h1 className="bv-title">Alerta Escolar</h1>
                <div className="bv-logo">
                    <img src={logo} alt="Logo Alerta Escolar" className="bv-img" />
                </div>
                <button onClick={handleContinue} className="bv-btn">
                    Continuar
                </button>
                <p className="bv-ver">Versión 1.0</p>
            </div>
            <div className="bv-deco bv-d1"></div>
            <div className="bv-deco bv-d2"></div>
            <div className="bv-deco bv-d3"></div>
            <div className="bv-deco bv-d4"></div>
        </div>
    );
}