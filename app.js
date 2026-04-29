// ========================
// ESTADO GLOBAL
// ========================
const state = {
    currentSearch: null,
    selectedFlight: null,
    passengers: 1
};

// ========================
// MODELO (Model)
// ========================
// Datos: consultas a la base de datos de vuelos disponibles con propiedades
const Model = {
    // Base de datos simulada de vuelos
    flights: [
        { id: 1, origen: 'BOG', destino: 'MDE', fecha: '2026-05-10', hora_salida: '08:00', hora_llegada: '09:00', aerolinea: 'AeroSearch', precio: 150000, asientos_disponibles: 12 },
        { id: 2, origen: 'BOG', destino: 'MDE', fecha: '2026-05-10', hora_salida: '10:30', hora_llegada: '11:30', aerolinea: 'AeroSearch Express', precio: 120000, asientos_disponibles: 4 },
        { id: 3, origen: 'BOG', destino: 'MDE', fecha: '2026-05-10', hora_salida: '14:15', hora_llegada: '15:15', aerolinea: 'AeroSearch', precio: 180000, asientos_disponibles: 25 },
        { id: 4, origen: 'BOG', destino: 'MDE', fecha: '2026-05-10', hora_salida: '18:45', hora_llegada: '19:45', aerolinea: 'AeroSearch Night', precio: 95000, asientos_disponibles: 8 },
        { id: 5, origen: 'BOG', destino: 'MDE', fecha: '2026-05-10', hora_salida: '21:00', hora_llegada: '22:00', aerolinea: 'AeroSearch', precio: 110000, asientos_disponibles: 15 },
        
        { id: 6, origen: 'MDE', destino: 'BOG', fecha: '2026-05-12', hora_salida: '07:30', hora_llegada: '08:30', aerolinea: 'AeroSearch Express', precio: 130000, asientos_disponibles: 5 },
        { id: 7, origen: 'CTG', destino: 'BOG', fecha: '2026-05-15', hora_salida: '12:00', hora_llegada: '13:30', aerolinea: 'AeroSearch', precio: 250000, asientos_disponibles: 20 },
        { id: 8, origen: 'CLO', destino: 'BOG', fecha: '2026-05-20', hora_salida: '09:00', hora_llegada: '10:00', aerolinea: 'AeroSearch', precio: 140000, asientos_disponibles: 10 }
    ],

    // Función para buscar vuelos simulando consulta a BD
    searchFlights: function(origen, destino, fecha, pasajeros) {
        // En una app real filtraríamos por fecha también. Aquí aseguramos que siempre haya resultados
        // para efectos de demostración de la SPA, filtrando solo por origen, destino y asientos.
        let results = this.flights.filter(flight => 
            flight.origen === origen && 
            flight.destino === destino && 
            flight.asientos_disponibles >= pasajeros
        );

        // Si no hay resultados exactos, mostramos vuelos de la ruta sin importar fecha
        if (results.length === 0) {
            results = this.flights.filter(flight => 
                flight.origen === 'BOG' && 
                flight.destino === 'MDE'
            );
        }

        // Ordenar por precio de menor a mayor
        return results.sort((a, b) => a.precio - b.precio); 
    },

    getFlightById: function(id) {
        return this.flights.find(f => f.id === parseInt(id));
    }
};

// ========================
// VISTA (View)
// ========================
// Funciones que renderizan HTML dinámicamente al DOM
const View = {
    appContainer: document.getElementById('app'),

    // Helper para formatear moneda en COP
    formatCurrency: function(amount) {
        return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(amount);
    },

    // Renderizar Navbar (compartido)
    renderNavbar: function() {
        return `
            <nav class="navbar">
                <h1 id="logo">✈️ AeroSearch</h1>
            </nav>
        `;
    },

    // Vista 1: Formulario de búsqueda
    renderSearchForm: function() {
        const html = `
            ${this.renderNavbar()}
            <div class="hero">
                <h2>Encuentra tu próximo destino</h2>
                <p>Vuelos seguros, cómodos y al mejor precio.</p>
            </div>
            <div class="container">
                <div class="card">
                    <form id="search-form">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Ciudad origen</label>
                                <select id="origen" required>
                                    <option value="BOG">Bogotá (BOG)</option>
                                    <option value="MDE">Medellín (MDE)</option>
                                    <option value="CTG">Cartagena (CTG)</option>
                                    <option value="CLO">Cali (CLO)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Ciudad destino</label>
                                <select id="destino" required>
                                    <option value="MDE">Medellín (MDE)</option>
                                    <option value="BOG">Bogotá (BOG)</option>
                                    <option value="CTG">Cartagena (CTG)</option>
                                    <option value="CLO">Cali (CLO)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Fecha de salida</label>
                                <input type="date" id="fecha" required>
                            </div>
                            <div class="form-group">
                                <label>Número de pasajeros</label>
                                <input type="number" id="pasajeros" min="1" max="9" value="1" required>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block" style="margin-top: 1.5rem;">Buscar vuelos</button>
                    </form>
                </div>
            </div>
        `;
        this.appContainer.innerHTML = html;
        
        // Asignar eventos (Controlador)
        document.getElementById('search-form').addEventListener('submit', Controller.handleSearch);
        document.getElementById('logo').addEventListener('click', () => Controller.renderView('search'));
    },

    // Vista 2: Resultados de búsqueda
    renderFlightResults: function(flights, origen, destino, pasajeros) {
        let flightsHtml = '';

        if (flights.length === 0) {
            flightsHtml = `
                <div class="card" style="text-align: center; padding: 3rem;">
                    <h3>No encontramos vuelos disponibles</h3>
                    <p>Intenta con otra ruta o fecha.</p>
                </div>`;
        } else {
            flightsHtml = flights.map(f => `
                <div class="flight-card">
                    <div class="flight-info">
                        <div>
                            <span class="badge">${f.aerolinea}</span>
                        </div>
                        <div class="flight-time">
                            <h3>${f.hora_salida}</h3>
                            <p>${f.origen}</p>
                        </div>
                        <div class="flight-duration">
                            <span>✈️ 1h 00m</span>
                        </div>
                        <div class="flight-time">
                            <h3>${f.hora_llegada}</h3>
                            <p>${f.destino}</p>
                        </div>
                    </div>
                    <div class="flight-price">
                        <p style="color: var(--secondary-color); font-weight: 500; font-size: 0.85rem;">${f.asientos_disponibles} asientos disponibles</p>
                        <h3>${this.formatCurrency(f.precio)}</h3>
                        <button class="btn btn-primary select-flight-btn" data-id="${f.id}">Seleccionar</button>
                    </div>
                </div>
            `).join('');
        }

        const html = `
            ${this.renderNavbar()}
            <div class="hero" style="padding: 2rem; background: var(--primary-color);"></div>
            <div class="container">
                <button class="btn btn-back" id="back-to-search">← Volver a buscar</button>
                <div class="header-row">
                    <h2>Vuelos de ${origen} a ${destino}</h2>
                    <p>${pasajeros} Pasajero(s)</p>
                </div>
                ${flightsHtml}
            </div>
        `;
        
        this.appContainer.innerHTML = html;

        // Asignar eventos (Controlador)
        document.getElementById('back-to-search').addEventListener('click', () => Controller.renderView('search'));
        document.getElementById('logo').addEventListener('click', () => Controller.renderView('search'));
        
        const selectButtons = document.querySelectorAll('.select-flight-btn');
        selectButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                Controller.handleSelectFlight(e.target.dataset.id);
            });
        });
    },

    // Vista 3: Formulario de pasajeros y pago simulado
    renderPassengerForm: function(flight, pasajeros) {
        const total = flight.precio * pasajeros;
        
        const html = `
            ${this.renderNavbar()}
            <div class="hero" style="padding: 2rem; background: var(--primary-color);"></div>
            <div class="container">
                <button class="btn btn-back" id="back-to-results">← Volver a resultados</button>
                
                <div class="grid-checkout" style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                    <div>
                        <div class="card">
                            <h2 style="color: var(--primary-color); margin-bottom: 1.5rem;">Datos del Pasajero</h2>
                            <form id="payment-form">
                                <div class="form-grid">
                                    <div class="form-group">
                                        <label>Nombre completo</label>
                                        <input type="text" id="nombre" required placeholder="Ej: Juan Pérez">
                                    </div>
                                    <div class="form-group">
                                        <label>Número de documento</label>
                                        <input type="text" id="documento" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Correo electrónico</label>
                                        <input type="email" id="email" required placeholder="correo@ejemplo.com">
                                    </div>
                                    <div class="form-group">
                                        <label>Teléfono</label>
                                        <input type="tel" id="telefono" required>
                                    </div>
                                </div>

                                <h2 style="color: var(--primary-color); margin: 2rem 0 1.5rem;">Pago Simulado</h2>
                                <div class="form-grid">
                                    <div class="form-group" style="grid-column: 1 / -1;">
                                        <label>Número de tarjeta</label>
                                        <input type="text" id="tarjeta" required placeholder="0000-0000-0000-0000" pattern="\\d{4}-\\d{4}-\\d{4}-\\d{4}" title="Formato: 0000-0000-0000-0000">
                                    </div>
                                    <div class="form-group">
                                        <label>Fecha de vencimiento</label>
                                        <input type="text" id="vencimiento" required placeholder="MM/AA" pattern="\\d{2}/\\d{2}">
                                    </div>
                                    <div class="form-group">
                                        <label>CVV</label>
                                        <input type="text" id="cvv" required placeholder="123" pattern="\\d{3,4}">
                                    </div>
                                </div>

                                <button type="submit" class="btn btn-primary btn-block" style="margin-top: 2rem; font-size: 1.1rem; padding: 1rem;">Confirmar compra</button>
                            </form>
                        </div>
                    </div>
                    
                    <div>
                        <div class="card" style="position: sticky; top: 2rem;">
                            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Resumen de Compra</h3>
                            <div style="margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                                <p style="margin-bottom: 0.5rem;"><strong>Vuelo:</strong> ${flight.origen} ➔ ${flight.destino}</p>
                                <p style="margin-bottom: 0.5rem;"><strong>Aerolínea:</strong> ${flight.aerolinea}</p>
                                <p style="margin-bottom: 0.5rem;"><strong>Salida:</strong> ${flight.hora_salida}</p>
                                <p style="margin-bottom: 0.5rem;"><strong>Pasajeros:</strong> ${pasajeros}</p>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; color: var(--primary-color);">
                                <span>Total:</span>
                                <span>${this.formatCurrency(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.appContainer.innerHTML = html;

        // Formatear tarjeta automáticamente con guiones
        const tarjetaInput = document.getElementById('tarjeta');
        tarjetaInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 16) value = value.slice(0, 16);
            e.target.value = value.replace(/(\d{4})(?=\d)/g, '$1-').replace(/-$/, '');
        });

        // Formatear vencimiento automáticamente
        const vencimientoInput = document.getElementById('vencimiento');
        vencimientoInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 4) value = value.slice(0, 4);
            if (value.length >= 3) {
                e.target.value = value.slice(0, 2) + '/' + value.slice(2);
            } else {
                e.target.value = value;
            }
        });

        // Asignar eventos (Controlador)
        document.getElementById('back-to-results').addEventListener('click', () => {
            if (state.currentSearch) {
                Controller.renderView('results', state.currentSearch);
            } else {
                Controller.renderView('search');
            }
        });
        document.getElementById('logo').addEventListener('click', () => Controller.renderView('search'));
        document.getElementById('payment-form').addEventListener('submit', Controller.handlePayment);
    },

    // Modal de éxito de compra
    renderSuccessModal: function(reserva, nombre, total) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <h2>¡Compra Exitosa!</h2>
                <p>Gracias por tu compra, <strong>${nombre}</strong>.</p>
                <p>Tu código de reserva es:</p>
                <div class="reservation-code">${reserva}</div>
                <p style="font-size: 0.9rem; color: #666; margin-bottom: 1.5rem;">Total pagado: ${this.formatCurrency(total)}</p>
                <button class="btn btn-primary btn-block" id="finish-btn">Volver al inicio</button>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('finish-btn').addEventListener('click', () => {
            document.body.removeChild(modal);
            Controller.renderView('search');
        });
    }
};

// ========================
// CONTROLADOR (Controller)
// ========================
// Funciones que manejan eventos y conectan Modelo con Vista
const Controller = {
    // Inicializar aplicación
    init: function() {
        this.renderView('search');
    },

    // Manejador central de navegación de vistas sin recargar
    renderView: function(viewName, data = null) {
        window.scrollTo(0, 0); // Resetear scroll
        
        switch(viewName) {
            case 'search':
                View.renderSearchForm();
                // Pre-poblar fecha con el día de mañana para UX
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                document.getElementById('fecha').valueAsDate = tomorrow;
                break;
            case 'results':
                View.renderFlightResults(data.flights, data.origen, data.destino, data.pasajeros);
                break;
            case 'passenger':
                View.renderPassengerForm(data.flight, data.pasajeros);
                break;
        }
    },

    // Evento: handleSearch
    handleSearch: function(e) {
        e.preventDefault();
        
        const origen = document.getElementById('origen').value;
        const destino = document.getElementById('destino').value;
        const fecha = document.getElementById('fecha').value;
        const pasajeros = parseInt(document.getElementById('pasajeros').value);

        if (origen === destino) {
            alert('El origen y destino no pueden ser iguales. Por favor selecciona rutas diferentes.');
            return;
        }

        // Consultar al modelo
        const flights = Model.searchFlights(origen, destino, fecha, pasajeros);
        
        // Guardar en el estado
        state.currentSearch = { flights, origen, destino, pasajeros };
        state.passengers = pasajeros;

        // Cambiar a vista de resultados
        Controller.renderView('results', state.currentSearch);
    },

    // Evento: handleSelectFlight
    handleSelectFlight: function(flightId) {
        const flight = Model.getFlightById(flightId);
        state.selectedFlight = flight;
        
        // Cambiar a vista de pasajero y pago
        Controller.renderView('passenger', { 
            flight: flight, 
            pasajeros: state.passengers 
        });
    },

    // Evento: handlePayment
    handlePayment: function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const total = state.selectedFlight.precio * state.passengers;
        
        // Generar código aleatorio AER-XXXXX
        const code = 'AER-' + Math.floor(10000 + Math.random() * 90000);
        
        // Mostrar modal de éxito a través de la vista
        View.renderSuccessModal(code, nombre, total);
    }
};

// Iniciar la aplicación cuando cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
    Controller.init();
});
