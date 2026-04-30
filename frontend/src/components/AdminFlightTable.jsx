import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const AdminFlightTable = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    origin_id: '',
    destination_id: '',
    departure_date: '',
    price: '',
    stock: ''
  });

  const fetchFlights = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/flights`);
      setFlights(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch flights.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this flight?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/flights/${id}`);
      setFlights(flights.filter(f => f.id !== id));
      alert('Flight deleted successfully.');
    } catch (err) {
      console.error(err);
      alert('Failed to delete flight.');
    }
  };

  const handleEdit = (flight) => {
    setEditingId(flight.id);
    // Format date for datetime-local input (YYYY-MM-DDTHH:mm)
    const date = new Date(flight.departure_date);
    const formattedDate = date.toISOString().slice(0, 16);
    
    setFormData({
      origin_id: flight.origin_id,
      destination_id: flight.destination_id,
      departure_date: formattedDate,
      price: flight.price,
      stock: flight.stock
    });
    setIsModalOpen(true);
  };

  const handleOpenModal = () => {
    setEditingId(null);
    setFormData({ origin_id: '', destination_id: '', departure_date: '', price: '', stock: '' });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (formData.origin_id === formData.destination_id) {
        alert('Origin and Destination must be different');
        setIsSubmitting(false);
        return;
      }

      const payload = {
        origin_id: parseInt(formData.origin_id),
        destination_id: parseInt(formData.destination_id),
        departure_date: formData.departure_date,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      if (editingId) {
        // Update
        const response = await axios.put(`${API_BASE_URL}/flights/${editingId}`, payload);
        // Note: The backend returns the updated flight but might not include the joined city data 
        // in the same format as the initial index fetch. To be safe, we'll re-fetch or find a way to update locally.
        // For this demo, let's just re-fetch to ensure the table shows city names correctly.
        await fetchFlights();
        alert('Flight updated successfully.');
      } else {
        // Create
        const response = await axios.post(`${API_BASE_URL}/flights`, payload);
        // Same here, re-fetch to get the joined city data for the new row
        await fetchFlights();
        alert('Flight added successfully.');
      }
      
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert(`Failed to ${editingId ? 'update' : 'add'} flight. Ensure IDs are valid and cities exist.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div>Loading flights...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-flight-table-container" style={{ position: 'relative', marginTop: '40px' }}>
      <h2>Manage Flights</h2>
      <button style={styles.addBtn} onClick={handleOpenModal}>+ Add New Flight</button>
      
      <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#1A3C6E', color: 'white' }}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Origin</th>
            <th style={styles.th}>Destination</th>
            <th style={styles.th}>Date & Time</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Stock</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flights.length === 0 ? (
            <tr>
              <td colSpan="7" style={styles.tdCenter}>No flights found.</td>
            </tr>
          ) : (
            flights.map((flight) => (
              <tr key={flight.id} style={styles.tr}>
                <td style={styles.td}>{flight.id}</td>
                <td style={styles.td}>{flight.origin?.name || flight.origin_id} ({flight.origin?.iata_code})</td>
                <td style={styles.td}>{flight.destination?.name || flight.destination_id} ({flight.destination?.iata_code})</td>
                <td style={styles.td}>{new Date(flight.departure_date).toLocaleString()}</td>
                <td style={styles.td}>${flight.price}</td>
                <td style={styles.td}>{flight.stock}</td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(flight)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(flight.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>{editingId ? 'Edit Flight' : 'Add New Flight'}</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={styles.label}>Origin City ID:</label>
                <input type="number" name="origin_id" required value={formData.origin_id} onChange={handleChange} style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Destination City ID:</label>
                <input type="number" name="destination_id" required value={formData.destination_id} onChange={handleChange} style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Departure Date & Time:</label>
                <input type="datetime-local" name="departure_date" required value={formData.departure_date} onChange={handleChange} style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Price ($):</label>
                <input type="number" name="price" step="0.01" required value={formData.price} onChange={handleChange} style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Stock (Seats):</label>
                <input type="number" name="stock" required value={formData.stock} onChange={handleChange} style={styles.input} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={handleCloseModal} style={styles.cancelBtn}>Cancel</button>
                <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>
                  {isSubmitting ? 'Saving...' : 'Save Flight'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  th: { padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' },
  td: { padding: '12px', borderBottom: '1px solid #ddd' },
  tdCenter: { padding: '12px', textAlign: 'center', borderBottom: '1px solid #ddd' },
  tr: { hover: { backgroundColor: '#f5f5f5' } },
  addBtn: { backgroundColor: '#1A3C6E', color: 'white', border: 'none', padding: '10px 15px', cursor: 'pointer', borderRadius: '4px', fontSize: '14px' },
  editBtn: { backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', marginRight: '5px', borderRadius: '4px' },
  deleteBtn: { backgroundColor: '#7B1D2E', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' },
  
  // Modal styles
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
  },
  modalContent: {
    backgroundColor: 'white', padding: '30px', borderRadius: '8px',
    width: '400px', maxWidth: '90%', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' },
  input: { width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' },
  cancelBtn: { backgroundColor: '#ccc', color: '#333', border: 'none', padding: '8px 15px', cursor: 'pointer', borderRadius: '4px' },
  submitBtn: { backgroundColor: '#1A3C6E', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer', borderRadius: '4px' }
};

export default AdminFlightTable;
