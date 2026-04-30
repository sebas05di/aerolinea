import React, { useState } from 'react';
import AdminFlightTable from './components/AdminFlightTable'
import AdminCityTable from './components/AdminCityTable'
import FlightSearch from './components/FlightSearch'

function App() {
  const [view, setView] = useState('client'); // 'client' or 'admin'

  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <i className="bi bi-airplane-engines me-2"></i>AeroLinea
          </a>
          <div className="navbar-nav ms-auto">
            <button 
              className={`nav-link btn px-4 me-2 rounded-pill ${view === 'client' ? 'active bg-white text-primary fw-bold' : 'text-white'}`}
              onClick={() => setView('client')}
            >
              <i className="bi bi-tag me-1"></i>Cliente
            </button>
            <button 
              className={`nav-link btn px-4 rounded-pill ${view === 'admin' ? 'active bg-white text-primary fw-bold' : 'text-white'}`}
              onClick={() => setView('admin')}
            >
              <i className="bi bi-shield-lock me-1"></i>Admin
            </button>
          </div>
        </div>
      </nav>

      <main>
        {view === 'client' ? (
          <FlightSearch />
        ) : (
          <div className="container py-4">
            <h1 className="display-5 fw-bold mb-4">Panel de Administración</h1>
            <AdminCityTable />
            <AdminFlightTable />
          </div>
        )}
      </main>
      
      <footer className="bg-light py-4 mt-5 border-top">
        <div className="container text-center text-muted small">
          &copy; 2026 AeroLinea - Gestión de Vuelos. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}

export default App
