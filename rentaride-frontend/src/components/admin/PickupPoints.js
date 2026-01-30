import { useEffect, useState } from "react";
import axios from "../../api/axiosConfig";
import { Button, Form, Table } from "react-bootstrap";

const PickupPoints = () => {
  const [cities, setCities] = useState([]);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [name, setName] = useState("");
  const [cityId, setCityId] = useState("");

  useEffect(() => {
    axios.get("/admin/cities").then(res => setCities(res.data));
    axios.get("/admin/pickup-points").then(res => setPickupPoints(res.data));
  }, []);

 const addPickupPoint = async () => {
  if (!name || !cityId) {
    alert("Pickup point name and city are required");
    return;
  }

  await axios.post("/admin/pickup-points", {
    pickupPointName: name,
    cityId
  });

  window.location.reload();
};
const deletePickupPoint = async (id) => {
  await axios.delete(`/admin/pickup-points/${id}`);
  window.location.reload();
};

const updatePickupPoint = async (p) => {
  const newName = prompt("Enter new pickup point name", p.pickupPointName);
  if (!newName) return;

  await axios.put(`/admin/pickup-points/${p.pickupPointId}`, {
    pickupPointName: newName,
    cityId: p.cityId
  });

  window.location.reload();
};



  return (
    <>
  <h4 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '-0.5px' }}>
    Manage Pickup Points
  </h4>

  {/* Refined Form Row */}
  <div className="d-flex gap-2 mb-4 p-3 bg-light rounded-3 border">
    <Form.Control 
      placeholder="Pickup Point Name" 
      className="border-0 shadow-sm"
      onChange={e => setName(e.target.value)} 
    />
    <Form.Select 
      className="border-0 shadow-sm" 
      style={{ width: '250px' }}
      onChange={e => setCityId(e.target.value)}
    >
      <option>Select City</option>
      {cities.map(c => (
        <option key={c.cityId} value={c.cityId}>{c.cityName}</option>
      ))}
    </Form.Select>
    <Button variant="primary" className="px-4 shadow-sm" onClick={addPickupPoint}>
      Add Point
    </Button>
  </div>

  {/* Modernized Table */}
  <Table hover responsive className="align-middle custom-table">
    <thead className="bg-white">
      <tr className="text-secondary text-uppercase small fw-bold">
        <th className="border-bottom py-3" style={{ width: '80px' }}>ID</th>
        <th className="border-bottom py-3">Pickup Point</th>
        <th className="border-bottom py-3">City</th>
        <th className="border-bottom py-3 text-end">Actions</th>
      </tr>
    </thead>
    <tbody className="border-top-0">
      {pickupPoints.map(p => (
        <tr key={p.pickupPointId} className="transition-all">
          <td className="text-muted fw-light">#{p.pickupPointId}</td>
          <td className="fw-bold text-dark">{p.pickupPointName}</td>
          <td>
            <span className="badge bg-info-subtle text-info border border-info-subtle px-3 py-2 rounded-pill">
              {p.cityName}
            </span>
          </td>
          <td className="text-end">
            <Button 
              variant="link" 
              className="text-decoration-none me-2 p-0 text-primary fw-semibold"
              onClick={() => updatePickupPoint(p)}
            >
              Edit
            </Button>
            <Button 
              variant="link" 
              className="text-decoration-none p-0 text-danger fw-semibold"
              onClick={() => deletePickupPoint(p.pickupPointId)}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
</>
  );
};

export default PickupPoints;
