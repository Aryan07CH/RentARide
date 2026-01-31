// ==================== src/components/customer/VehicleSearch.js (UPDATED) ====================
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import Loader from '../common/Loader';
import { formatCurrency } from '../../utils/validators';

const VehicleSearch = () => {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPickupPoint, setSelectedPickupPoint] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/customer/cities');
      setCities(response.data.data);
    } catch (err) {
      setError('Failed to fetch cities');
    } finally {
      setLoading(false);
    }
  };

  const handleCityChange = async (e) => {
    const cityId = e.target.value;
    setSelectedCity(cityId);
    setSelectedPickupPoint('');
    setVehicles([]);
    
    if (cityId) {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/customer/cities/${cityId}/pickup-points`);
        setPickupPoints(response.data.data);
      } catch (err) {
        setError('Failed to fetch pickup points');
      } finally {
        setLoading(false);
      }
    } else {
      setPickupPoints([]);
    }
  };

  const handlePickupPointChange = async (e) => {
    const pickupPointId = e.target.value;
    setSelectedPickupPoint(pickupPointId);
    
    if (pickupPointId) {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/customer/vehicles?pickupPointId=${pickupPointId}`);
        setVehicles(response.data.data);
        if (response.data.data.length === 0) {
          setError('No vehicles available at this location');
        }
      } catch (err) {
        setError('Failed to fetch vehicles');
      } finally {
        setLoading(false);
      }
    } else {
      setVehicles([]);
    }
  };

  const handleBookVehicle = (vehicle) => {
    navigate('/customer/bookings', { state: { vehicle, pickupPointId: selectedPickupPoint } });
  };

  return (
    <Container>
      <h2 className="mb-4 fw-bold">Search Vehicles</h2>
      
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body className="p-4">
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label className="fw-bold">Select City</Form.Label>
                <Form.Select 
                  value={selectedCity} 
                  onChange={handleCityChange}
                  size="lg"
                >
                  <option value="">Choose a city...</option>
                  {cities.map(city => (
                    <option key={city.cityId} value={city.cityId}>
                      {city.cityName}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label className="fw-bold">Select Pickup Point</Form.Label>
                <Form.Select 
                  value={selectedPickupPoint} 
                  onChange={handlePickupPointChange}
                  disabled={!selectedCity}
                  size="lg"
                >
                  <option value="">Choose a pickup point...</option>
                  {pickupPoints.map(point => (
                    <option key={point.pickupPointId} value={point.pickupPointId}>
                      {point.pickupPointName}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {error && <Alert variant="warning" dismissible onClose={() => setError('')}>{error}</Alert>}

      {loading && <Loader message="Searching vehicles..." />}

      {!loading && vehicles.length > 0 && (
        <>
          <h4 className="mb-3">Available Vehicles ({vehicles.length})</h4>
          <Row className="g-4">
            {vehicles.map(vehicle => (
              <Col key={vehicle.vehicleId} md={6} lg={4}>
                <Card className="h-100 border-0 shadow-sm hover-card">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="card-title mb-0">{vehicle.model}</h5>
                      <Badge bg={vehicle.type === 'CAR' ? 'primary' : 'success'}>
                        {vehicle.type}
                      </Badge>
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Registration:</span>
                        <strong className="small">{vehicle.registrationNumber || 'N/A'}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Price per day:</span>
                        <strong className="text-primary">{formatCurrency(vehicle.pricePerDay)}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Mileage:</span>
                        <span>{vehicle.mileage ? `${vehicle.mileage} km/l` : 'N/A'}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Fuel Type:</span>
                        <Badge bg="secondary">{vehicle.fuelType || 'N/A'}</Badge>
                      </div>
                      {vehicle.type === 'CAR' && vehicle.numberOfSeats && (
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Seats:</span>
                          <span>
                            <i className="bi bi-person-fill"></i> {vehicle.numberOfSeats}
                          </span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Vendor:</span>
                        <span>{vehicle.vendorName}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Availability:</span>
                        <Badge bg={vehicle.availability ? 'success' : 'danger'}>
                          {vehicle.availability ? 'Available' : 'Not Available'}
                        </Badge>
                      </div>
                    </div>

                    <Button 
                      variant="primary" 
                      className="w-100"
                      onClick={() => handleBookVehicle(vehicle)}
                      disabled={!vehicle.availability}
                    >
                      Book Now
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {!loading && !error && vehicles.length === 0 && selectedPickupPoint && (
        <Alert variant="info">
          No vehicles available at the selected location. Please try another pickup point.
        </Alert>
      )}
    </Container>
  );
};

export default VehicleSearch;