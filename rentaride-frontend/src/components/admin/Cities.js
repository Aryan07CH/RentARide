import { useEffect, useState } from "react";
import axios from "../../api/axiosConfig";
import { Button, Form, Table } from "react-bootstrap";
import "../../styles/adminTables.css";


const Cities = () => {
  const [cities, setCities] = useState([]);
  const [cityName, setCityName] = useState("");

  const loadCities = async () => {
    const res = await axios.get("/admin/cities");
    setCities(res.data);
  };

  const addCity = async () => {
    await axios.post("/admin/cities", { cityName });
    setCityName("");
    loadCities();
  };

  const deleteCity = async (id) => {
  await axios.delete(`/admin/cities/${id}`);
  loadCities();
};

const updateCity = async (id, oldName) => {
  const newName = prompt("Enter new city name", oldName);
  if (!newName) return;

  await axios.put(`/admin/cities/${id}`, { cityName: newName });
  loadCities();
};

  useEffect(() => {
    loadCities();
  }, []);

  return (
    <>
      <h4 >Manage Cities</h4>
      <Form className="d-flex mb-3">
        <Form.Control
          placeholder="City Name"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
        />
        <Button className="ms-2" onClick={addCity}>Add</Button>
      </Form>

      <Table hover responsive className="align-middle border-top">
        <thead className="bg-white">
          <tr className="text-secondary text-uppercase small fw-bold">
            {/* text-center applied to headers */}
            <th className="py-3 text-center" style={{ width: '120px' }}>Ref ID</th>
            <th className="py-3 text-center">City Name</th>
            <th className="py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cities.map(c => (
            <tr key={c.cityId}>
              {/* text-center applied to data cells */}
              <td className="text-center">
                <span className="badge bg-secondary-subtle text-secondary px-2 py-1 font-monospace">
                  #{c.cityId}
                </span>
              </td>
              <td className="fw-bold text-dark text-center">
                {c.cityName}
              </td>
              <td className="text-center">
                {/* Centering the action group */}
                <div className="d-flex justify-content-center gap-3">
                  <Button 
                    variant="link" 
                    className="text-decoration-none p-0 text-primary fw-semibold"
                    onClick={() => updateCity(c.cityId, c.cityName)}
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="link" 
                    className="text-decoration-none p-0 text-danger fw-semibold"
                    onClick={() => deleteCity(c.cityId)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default Cities;
