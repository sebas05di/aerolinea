import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const AdminCityTable = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    iata_code: ''
  });

  const fetchCities = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/cities`);
      setCities(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch cities.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this city? It cannot be deleted if there are flights associated with it.')) return;
    try {
      await axios.delete(`${API_BASE_URL}/cities/${id}`);
      setCities(cities.filter(c => c.id !== id));
      alert('City deleted successfully.');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Failed to delete city.');
    }
  };

  const handleEdit = (city) => {
    setEditingId(city.id);
    setFormData({ name: city.name, iata_code: city.iata_code });
    setIsModalOpen(true);
  };

  const handleOpenModal = () => {
    setEditingId(null);
    setFormData({ name: '', iata_code: '' });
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
      if (editingId) {
        // Update
        const response = await axios.put(`${API_BASE_URL}/cities/${editingId}`, {
          name: formData.name,
          iata_code: formData.iata_code.toUpperCase()
        });
        setCities(cities.map(c => c.id === editingId ? response.data : c));
        alert('City updated successfully.');
      } else {
        // Create
        const response = await axios.post(`${API_BASE_URL}/cities`, {
          name: formData.name,
          iata_code: formData.iata_code.toUpperCase()
        });
        setCities([...cities, response.data]);
        alert('City added successfully.');
      }
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || `Failed to ${editingId ? 'update' : 'add'} city.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div>Loading cities...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-city-table-container" style={{ position: 'relative', marginTop: '40px' }}>
      <h2>Manage Cities</h2>
      <button style={styles.addBtn} onClick={handleOpenModal}>+ Add New City</button>
      
      <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#7B1D2E', color: 'white' }}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>IATA Code</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cities.length === 0 ? (
            <tr>
              <td colSpan="4" style={styles.tdCenter}>No cities found.</td>
            </tr>
          ) : (
            cities.map((city) => (
              <tr key={city.id} style={styles.tr}>
                <td style={styles.td}>{city.id}</td>
                <td style={styles.td}>{city.name}</td>
                <td style={styles.td}>{city.iata_code}</td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(city)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(city.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>{editingId ? 'Edit City' : 'Add New City'}</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={styles.label}>City Name:</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>IATA Code (3 letters):</label>
                <input type="text" name="iata_code" required maxLength="3" value={formData.iata_code} onChange={handleChange} style={styles.input} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={handleCloseModal} style={styles.cancelBtn}>Cancel</button>
                <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>
                  {isSubmitting ? 'Saving...' : 'Save City'}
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
  addBtn: { backgroundColor: '#7B1D2E', color: 'white', border: 'none', padding: '10px 15px', cursor: 'pointer', borderRadius: '4px', fontSize: '14px' },
  editBtn: { backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', marginRight: '5px', borderRadius: '4px' },
  deleteBtn: { backgroundColor: '#1A3C6E', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' },
  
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
  submitBtn: { backgroundColor: '#7B1D2E', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer', borderRadius: '4px' }
};

export default AdminCityTable;
