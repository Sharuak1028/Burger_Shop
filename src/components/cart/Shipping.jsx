import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/shipping.scss';

const ShippingPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: ''
  });

  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.zipCode.trim()) errors.zipCode = 'Zip Code is required';
    if (!formData.country.trim()) errors.country = 'Country is required';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length === 0) {
      // If form is valid, proceed to checkout
      console.log('Shipping information submitted:', formData);
      navigate('/payment');
    } else {
      setFormErrors(errors);
    }
  };

  return (
    <div className="shipping-page-container">
      <div className="shipping-form-wrapper">
        <h1 className="shipping-heading">Shipping Information</h1>
        <form onSubmit={handleSubmit} className="shipping-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`form-input ${formErrors.fullName ? 'input-error' : ''}`}
            />
            {formErrors.fullName && <p className="error-text">{formErrors.fullName}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`form-input ${formErrors.address ? 'input-error' : ''}`}
            />
            {formErrors.address && <p className="error-text">{formErrors.address}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`form-input ${formErrors.city ? 'input-error' : ''}`}
            />
            {formErrors.city && <p className="error-text">{formErrors.city}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="zipCode">Zip Code</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              className={`form-input ${formErrors.zipCode ? 'input-error' : ''}`}
            />
            {formErrors.zipCode && <p className="error-text">{formErrors.zipCode}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={`form-input ${formErrors.country ? 'input-error' : ''}`}
            />
            {formErrors.country && <p className="error-text">{formErrors.country}</p>}
          </div>
          <div className="button-group">
            <button type="button" onClick={() => navigate('/cart')} className="back-button">
              Back to Cart
            </button>
            <button type="submit" className="continue-button">
              Continue to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShippingPage;
