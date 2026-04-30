import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const FlightSearch = () => {
  const [flights, setFlights] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    origin_id: '',
    destination_id: '',
    date: ''
  });

  useEffect(() => {
    fetchCities();
    fetchFlights();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/cities`);
      setCities(response.data);
    } catch (err) {
      console.error('Error fetching cities:', err);
    }
  };

  const fetchFlights = async (searchFilters = filters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchFilters.origin_id) params.append('origin_id', searchFilters.origin_id);
      if (searchFilters.destination_id) params.append('destination_id', searchFilters.destination_id);
      if (searchFilters.date) params.append('date', searchFilters.date);

      const response = await axios.get(`${API_BASE_URL}/flights?${params.toString()}`);
      setFlights(response.data);
    } catch (err) {
      console.error('Error fetching flights:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchFlights();
  };

  const clearFilters = () => {
    const defaultFilters = { origin_id: '', destination_id: '', date: '' };
    setFilters(defaultFilters);
    fetchFlights(defaultFilters);
  };

  return (
    <div className="container py-5">
      <div className="row mb-5 justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
            <div className="card-header bg-primary text-white p-4">
              <h3 className="mb-0"><i className="bi bi-search me-2"></i>Busca tu Próximo Destino</h3>
            </div>
            <div className="card-body p-4 bg-light">
              <form onSubmit={handleSearch} className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-bold">Origen</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white"><i className="bi bi-geo-alt"></i></span>
                    <select name="origin_id" className="form-select" value={filters.origin_id} onChange={handleFilterChange}>
                      <option value="">Cualquier origen</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name} ({city.iata_code})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold">Destino</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white"><i className="bi bi-geo-fill"></i></span>
                    <select name="destination_id" className="form-select" value={filters.destination_id} onChange={handleFilterChange}>
                      <option value="">Cualquier destino</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name} ({city.iata_code})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold">Fecha</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white"><i className="bi bi-calendar-event"></i></span>
                    <input type="date" name="date" className="form-select" value={filters.date} onChange={handleFilterChange} />
                  </div>
                </div>
                <div className="col-12 d-flex gap-2 justify-content-center mt-4">
                  <button type="submit" className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm">
                    Buscar Vuelos
                  </button>
                  <button type="button" onClick={clearFilters} className="btn btn-outline-secondary btn-lg px-4 rounded-pill">
                    Limpiar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12">
          <h4 className="mb-4 d-flex align-items-center">
            <i className="bi bi-airplane me-2 text-primary"></i>
            {loading ? 'Buscando...' : `${flights.length} Vuelos encontrados`}
          </h4>
        </div>

        {loading ? (
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : flights.length === 0 ? (
          <div className="col-12 text-center py-5">
            <div className="display-6 text-muted mb-3"><i className="bi bi-emoji-frown"></i></div>
            <p className="lead">No encontramos vuelos para tu búsqueda. Intenta con otros filtros.</p>
          </div>
        ) : (
          flights.map(flight => (
            <div key={flight.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 rounded-4 hover-lift transition-all overflow-hidden border-top border-primary border-5">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">Clase Económica</span>
                    <h5 className="text-primary fw-bold mb-0">${flight.price}</h5>
                  </div>
                  
                  <div className="row align-items-center mb-4">
                    <div className="col text-center">
                      <div className="fw-bold fs-5">{flight.origin?.iata_code}</div>
                      <div className="small text-muted text-truncate">{flight.origin?.name}</div>
                    </div>
                    <div className="col-auto text-muted px-0">
                      <div className="d-flex flex-column align-items-center">
                        <i className="bi bi-airplane-fill fs-4 rotate-90"></i>
                        <hr className="w-100 my-1" />
                      </div>
                    </div>
                    <div className="col text-center">
                      <div className="fw-bold fs-5">{flight.destination?.iata_code}</div>
                      <div className="small text-muted text-truncate">{flight.destination?.name}</div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2 border-top pt-3">
                    <div className="d-flex align-items-center text-secondary small">
                      <i className="bi bi-clock me-2"></i>
                      <span>Salida: {new Date(flight.departure_date).toLocaleDateString()} - {new Date(flight.departure_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                    <div className="d-flex align-items-center text-secondary small">
                      <i className="bi bi-people me-2"></i>
                      <span>Disponibilidad: <span className={flight.stock < 10 ? 'text-danger fw-bold' : 'text-success'}>{flight.stock} asientos</span></span>
                    </div>
                  </div>
                </div>
                <div className="card-footer bg-white p-3 border-0">
                  <button className="btn btn-outline-primary w-100 rounded-pill fw-bold" disabled={flight.stock === 0}>
                    {flight.stock === 0 ? 'Agotado' : 'Reservar Ahora'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .rotate-90 {
          transform: rotate(90deg);
        }
      `}</style>
    </div>
  );
};

export default FlightSearch;
