import { useEffect, useState } from "react";
import axios from "../../api/axiosConfig";
import { Button, Form, Table } from "react-bootstrap";
import "../../styles/adminTables.css";

const Cities = () => {
  const [cities, setCities] = useState([]);
  const [cityName, setCityName] = useState("");

  const loadCities = async () => {
    const res = await axios.get("/admin/cities");
    setCities(res.data.data);
  };

  const addCity = async () => {
    if (!cityName.trim()) {
      alert("Please enter a city name");
      return;
    }
    await axios.post("/admin/cities", { cityName });
    setCityName("");
    loadCities();
  };

  const deleteCity = async (id) => {
    if (window.confirm("Are you sure you want to delete this city?")) {
      await axios.delete(`/admin/cities/${id}`);
      loadCities();
    }
  };

  const updateCity = async (id, oldName) => {
    const newName = prompt("Enter new city name", oldName);
    if (!newName || newName.trim() === "") return;

    await axios.put(`/admin/cities/${id}`, { cityName: newName });
    loadCities();
  };

  useEffect(() => {
    loadCities();
  }, []);

  return (
    <div className="admin-container">
      <h4 className="admin-header">Manage Cities</h4>

      {/* Add City Form */}
      <div className="form-card">
        <div className="d-flex gap-2">
          <Form.Control
            placeholder="Enter city name"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCity()}
          />
          <Button variant="primary" onClick={addCity}>
            Add City
          </Button>
        </div>
      </div>

      {/* Cities Table */}
      <Table hover responsive className="admin-table">
        <thead>
          <tr>
            <th style={{ width: '120px' }}>ID</th>
            <th>City Name</th>
            <th style={{ width: '180px', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cities.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center text-muted py-4">
                No cities found. Add your first city above.
              </td>
            </tr>
          ) : (
            cities.map(c => (
              <tr key={c.cityId}>
                <td>
                  <span className="id-badge">#{c.cityId}</span>
                </td>
                <td className="fw-semibold text-dark">
                  {c.cityName}
                </td>
                <td>
                  <div className="action-btns">
                    <button 
                      className="btn-action edit"
                      onClick={() => updateCity(c.cityId, c.cityName)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-action delete"
                      onClick={() => deleteCity(c.cityId)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default Cities;