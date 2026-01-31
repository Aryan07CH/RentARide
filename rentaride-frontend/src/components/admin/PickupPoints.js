import { useEffect, useState } from "react";
import axios from "../../api/axiosConfig";
import { Button, Form, Table } from "react-bootstrap";
import "../../styles/adminTables.css";

const PickupPoints = () => {
  const [cities, setCities] = useState([]);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [name, setName] = useState("");
  const [cityId, setCityId] = useState("");

  const loadData = async () => {
    const citiesRes = await axios.get("/admin/cities");
    const pickupPointsRes = await axios.get("/admin/pickup-points");
    setCities(citiesRes.data.data);
    setPickupPoints(pickupPointsRes.data.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addPickupPoint = async () => {
    if (!name.trim() || !cityId) {
      alert("Please enter pickup point name and select a city");
      return;
    }

    await axios.post("/admin/pickup-points", {
      pickupPointName: name,
      cityId
    });

    setName("");
    setCityId("");
    loadData();
  };

  const deletePickupPoint = async (id) => {
    if (window.confirm("Are you sure you want to delete this pickup point?")) {
      await axios.delete(`/admin/pickup-points/${id}`);
      loadData();
    }
  };

  const updatePickupPoint = async (p) => {
    const newName = prompt("Enter new pickup point name", p.pickupPointName);
    if (!newName || newName.trim() === "") return;

    await axios.put(`/admin/pickup-points/${p.pickupPointId}`, {
      pickupPointName: newName,
      cityId: p.cityId
    });

    loadData();
  };

  const getCityBadgeClass = (cityName) => {
    const city = cityName.toLowerCase();
    if (city.includes('mumbai')) return 'city-badge mumbai';
    if (city.includes('pune')) return 'city-badge pune';
    if (city.includes('delhi')) return 'city-badge delhi';
    if (city.includes('bangalore')) return 'city-badge bangalore';
    return 'city-badge';
  };

  return (
    <div className="admin-container">
      <h4 className="admin-header">Manage Pickup Points</h4>

      {/* Add Pickup Point Form */}
      <div className="form-card">
        <div className="d-flex gap-2">
          <Form.Control 
            placeholder="Pickup Point Name" 
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addPickupPoint()}
          />
          <Form.Select 
            style={{ width: '250px' }}
            value={cityId}
            onChange={e => setCityId(e.target.value)}
          >
            <option value="">Select City</option>
            {cities.map(c => (
              <option key={c.cityId} value={c.cityId}>{c.cityName}</option>
            ))}
          </Form.Select>
          <Button variant="primary" onClick={addPickupPoint}>
            Add Point
          </Button>
        </div>
      </div>

      {/* Pickup Points Table */}
      <Table hover responsive className="admin-table">
        <thead>
          <tr>
            <th style={{ width: '100px' }}>ID</th>
            <th>Pickup Point</th>
            <th style={{ width: '200px' }}>City</th>
            <th style={{ width: '180px', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pickupPoints.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center text-muted py-4">
                No pickup points found. Add your first pickup point above.
              </td>
            </tr>
          ) : (
            pickupPoints.map(p => (
              <tr key={p.pickupPointId}>
                <td>
                  <span className="id-badge">#{p.pickupPointId}</span>
                </td>
                <td className="fw-semibold text-dark">
                  {p.pickupPointName}
                </td>
                <td>
                  <span className={getCityBadgeClass(p.cityName)}>
                    {p.cityName}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button 
                      className="btn-action edit"
                      onClick={() => updatePickupPoint(p)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-action delete"
                      onClick={() => deletePickupPoint(p.pickupPointId)}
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

export default PickupPoints;