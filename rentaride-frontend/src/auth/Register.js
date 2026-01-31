
// ==================== src/auth/Register.js ====================
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Tabs, Tab } from 'react-bootstrap';
import axiosInstance from '../api/axiosConfig';
import { validateEmail, validatePassword, validateAadhaar, validatePAN } from '../utils/validators';

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('customer');
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    licenseNumber: ''
  });
  const [vendorData, setVendorData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    aadhaarNumber: '',
    panNumber: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomerData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setApiError('');
  };

  const handleVendorChange = (e) => {
    const { name, value } = e.target;
    setVendorData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setApiError('');
  };

  const validateCustomer = () => {
    const newErrors = {};
    
    if (!customerData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (customerData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }
    
    if (!customerData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(customerData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!customerData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(customerData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (customerData.password !== customerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!customerData.licenseNumber.trim()) {
      newErrors.licenseNumber = 'License number is required';
    } else if (customerData.licenseNumber.trim().length < 5) {
      newErrors.licenseNumber = 'License number must be at least 5 characters';
    } else if (!/^[A-Z0-9-]+$/i.test(customerData.licenseNumber)) {
      newErrors.licenseNumber = 'License number can only contain letters, numbers, and hyphens';
    }
    
    return newErrors;
  };

  const validateVendor = () => {
    const newErrors = {};
    
    if (!vendorData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (vendorData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }
    
    if (!vendorData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(vendorData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!vendorData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(vendorData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (vendorData.password !== vendorData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!vendorData.aadhaarNumber && !vendorData.panNumber) {
      newErrors.identity = 'Either Aadhaar or PAN is required';
    }
    
    if (vendorData.aadhaarNumber && !validateAadhaar(vendorData.aadhaarNumber)) {
      newErrors.aadhaarNumber = 'Aadhaar must be exactly 12 digits';
    }
    
    if (vendorData.panNumber && !validatePAN(vendorData.panNumber)) {
      newErrors.panNumber = 'PAN format: ABCDE1234F';
    }
    
    return newErrors;
  };

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateCustomer();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setApiError('');
    
    try {
      const payload = {
        name: customerData.name.trim(),
        email: customerData.email.trim(),
        password: customerData.password,
        licenseNumber: customerData.licenseNumber.trim().toUpperCase()
      };
      
      await axiosInstance.post('/auth/register/customer', payload);
      setSuccessMessage('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVendorSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateVendor();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setApiError('');
    
    try {
      const payload = {
        name: vendorData.name.trim(),
        email: vendorData.email.trim(),
        password: vendorData.password,
        aadhaarNumber: vendorData.aadhaarNumber || null,
        panNumber: vendorData.panNumber ? vendorData.panNumber.toUpperCase() : null
      };
      
      await axiosInstance.post('/auth/register/vendor', payload);
      setSuccessMessage('Vendor registration successful! Awaiting admin approval. Redirecting to login...');
      setTimeout(() => navigate('/login'), 3000);
    } catch (error) {
      if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">Create Account</h2>
                <p className="text-muted">Join RentARide today</p>
              </div>
              
              {apiError && <Alert variant="danger">{apiError}</Alert>}
              {successMessage && <Alert variant="success">{successMessage}</Alert>}
              
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => {
                  setActiveTab(k);
                  setErrors({});
                  setApiError('');
                }}
                className="mb-4"
              >
                <Tab eventKey="customer" title="Customer">
                  <Form onSubmit={handleCustomerSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={customerData.name}
                        onChange={handleCustomerChange}
                        isInvalid={!!errors.name}
                        placeholder="Enter your full name"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={customerData.email}
                        onChange={handleCustomerChange}
                        isInvalid={!!errors.email}
                        placeholder="Enter your email"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>License Number</Form.Label>
                      <Form.Control
                        type="text"
                        name="licenseNumber"
                        value={customerData.licenseNumber}
                        onChange={handleCustomerChange}
                        isInvalid={!!errors.licenseNumber}
                        placeholder="e.g., DL1234567890123"
                        maxLength={20}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.licenseNumber}
                      </Form.Control.Feedback>
                      <Form.Text className="text-muted">
                        Enter your driving license number (letters, numbers, and hyphens only)
                      </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={customerData.password}
                        onChange={handleCustomerChange}
                        isInvalid={!!errors.password}
                        placeholder="Create a password (min 6 characters)"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={customerData.confirmPassword}
                        onChange={handleCustomerChange}
                        isInvalid={!!errors.confirmPassword}
                        placeholder="Confirm your password"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.confirmPassword}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit" 
                      className="w-100 mt-3"
                      disabled={loading}
                    >
                      {loading ? 'Registering...' : 'Register as Customer'}
                    </Button>
                  </Form>
                </Tab>

                <Tab eventKey="vendor" title="Vendor">
                  <Form onSubmit={handleVendorSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={vendorData.name}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.name}
                        placeholder="Enter your full name"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={vendorData.email}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.email}
                        placeholder="Enter your email"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={vendorData.password}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.password}
                        placeholder="Create a password (min 6 characters)"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={vendorData.confirmPassword}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.confirmPassword}
                        placeholder="Confirm your password"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.confirmPassword}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <div className="alert alert-info">
                      <small>At least one identity document is required (Aadhaar or PAN)</small>
                    </div>

                    {errors.identity && (
                      <Alert variant="danger">{errors.identity}</Alert>
                    )}

                    <Form.Group className="mb-3">
                      <Form.Label>Aadhaar Number (Optional)</Form.Label>
                      <Form.Control
                        type="text"
                        name="aadhaarNumber"
                        value={vendorData.aadhaarNumber}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.aadhaarNumber}
                        placeholder="Enter 12-digit Aadhaar"
                        maxLength={12}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.aadhaarNumber}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>PAN Number (Optional)</Form.Label>
                      <Form.Control
                        type="text"
                        name="panNumber"
                        value={vendorData.panNumber}
                        onChange={handleVendorChange}
                        isInvalid={!!errors.panNumber}
                        placeholder="Format: ABCDE1234F"
                        maxLength={10}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.panNumber}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit" 
                      className="w-100 mt-3"
                      disabled={loading}
                    >
                      {loading ? 'Registering...' : 'Register as Vendor'}
                    </Button>
                  </Form>
                </Tab>
              </Tabs>
              
              <div className="text-center mt-4">
                <p className="text-muted mb-0">
                  Already have an account? <Link to="/login" className="text-primary fw-bold">Login here</Link>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
