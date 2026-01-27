
// ==================== src/components/vendor/AddVehicle.js ====================
import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import { VEHICLE_TYPES } from '../../utils/constants';

const AddVehicle = () => {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [pickupPoints, setPickupPoints] = useState([]);
  const [formData, setFormData] = useState({
    model: '',
    type: '',
    pricePerDay: '',
    cityId: '',
    pickupPointId: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await axiosInstance.get('/customer/cities');
      setCities(response.data.data);
    } catch (err) {
      setApiError('Failed to fetch cities');
    }
  };

  const handleCityChange = async (cityId) => {
    setFormData(prev => ({ ...prev, cityId, pickupPointId: '' }));
    
    if (cityId) {
      try {
        const response = await axiosInstance.get(`/customer/cities/${cityId}/pickup-points`);
        setPickupPoints(response.data.data);
      } catch (err) {
        setApiError('Failed to fetch pickup points');
      }
    } else {
      setPickupPoints([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cityId') {
      handleCityChange(value);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setApiError('');
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.model.trim()) {
      newErrors.model = 'Vehicle model is required';
    }
    
    if (!formData.type) {
      newErrors.type = 'Vehicle type is required';
    }
    
    if (!formData.pricePerDay) {
      newErrors.pricePerDay = 'Price per day is required';
    } else if (parseFloat(formData.pricePerDay) <= 0) {
      newErrors.pricePerDay = 'Price must be greater than 0';
    }
    
    if (!formData.pickupPointId) {
      newErrors.pickupPointId = 'Pickup point is required';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setApiError('');
    
    try {
      const payload = {
        model: formData.model.trim(),
        type: formData.type,
        pricePerDay: parseFloat(formData.pricePerDay),
        pickupPointId: parseInt(formData.pickupPointId)
      };
      
      await axiosInstance.post('/vendor/vehicles', payload);
      alert('Vehicle added successfully! Awaiting admin approval.');
      navigate('/vendor/vehicles');
    } catch (error) {
      if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError('Failed to add vehicle. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h2 className="mb-4 fw-bold">Add New Vehicle</h2>
              
              {apiError && <Alert variant="danger">{apiError}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Vehicle Model *</Form.Label>
                  <Form.Control
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    isInvalid={!!errors.model}
                    placeholder="e.g., Honda City, Yamaha R15"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.model}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Vehicle Type *</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    isInvalid={!!errors.type}
                  >
                    <option value="">Select vehicle type...</option>
                    <option value={VEHICLE_TYPES.CAR}>Car</option>
                    <option value={VEHICLE_TYPES.BIKE}>Bike</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.type}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Price Per Day (₹) *</Form.Label>
                  <Form.Control
                    type="number"
                    name="pricePerDay"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    isInvalid={!!errors.pricePerDay}
                    placeholder="Enter daily rental price"
                    min="0"
                    step="0.01"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.pricePerDay}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>City *</Form.Label>
                  <Form.Select
                    name="cityId"
                    value={formData.cityId}
                    onChange={handleChange}
                  >
                    <option value="">Select city...</option>
                    {cities.map(city => (
                      <option key={city.cityId} value={city.cityId}>
                        {city.cityName}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Pickup Point *</Form.Label>
                  <Form.Select
                    name="pickupPointId"
                    value={formData.pickupPointId}
                    onChange={handleChange}
                    isInvalid={!!errors.pickupPointId}
                    disabled={!formData.cityId}
                  >
                    <option value="">Select pickup point...</option>
                    {pickupPoints.map(point => (
                      <option key={point.pickupPointId} value={point.pickupPointId}>
                        {point.pickupPointName}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.pickupPointId}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="d-grid gap-2 mt-4">
                  <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Adding Vehicle...' : 'Add Vehicle'}
                  </Button>
                  <Button variant="outline-secondary" onClick={() => navigate('/vendor/vehicles')}>
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddVehicle;
