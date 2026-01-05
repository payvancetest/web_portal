import React, { useState, useRef, useEffect } from 'react';
import { parseAmount } from './parseAmount';
import { ToastContainer, toast } from 'react-toastify';
import '../inputfield/InputField.css';

const formatShortAmount = (amount) => {
  if (amount >= 10000000) {
    return (amount / 10000000).toFixed(1) + 'Cr';
  } else if (amount >= 100000) {
    return (amount / 100000).toFixed(1) + 'L';
  } else if (amount >= 1000) {
    return (amount / 1000).toFixed(1) + 'K';
  }
  return amount;
};

const AmountField = ({ 
  label, 
  value = '', 
  onChange, 
  placeholder, 
  required, 
  name, 
  classname = "large-Inpute", 
  disabled,
  min,
  max
}) => {
  const [displayValue, setDisplayValue] = useState(value.toString());
  const [parsedValue, setParsedValue] = useState(value ? parseAmount(value) : '');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    setDisplayValue(value.toString());
    setParsedValue(value ? parseAmount(value) : '');
  }, [value]);

  const validate = (inputValue) => {
    if (!required && !inputValue) {
      return '';
    }

    if (required && !inputValue) {
      return 'This field is required';
    }

    const parsed = parseAmount(inputValue);
    if (isNaN(parsed)) {
      return 'Invalid amount';
    }

    if (min && parsed < min) {
      return `Amount should be at least ₹${min}`;
    }

    if (max && parsed > max) {
      return `Amount should not exceed ₹${max}`;
    }

    return '';
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setDisplayValue(input);
    const parsed = parseAmount(input);
    setParsedValue(parsed || '');

    const errorMessage = validate(input);
    setError(errorMessage);

    if (!errorMessage) {
      onChange({ target: { name, value: parsed, error: errorMessage } });
    }
  };

  const handleBlur = () => {
    const errorMessage = validate(displayValue);
    if (errorMessage) {
      setError(errorMessage);
      toast.error(errorMessage);
      inputRef.current?.focus();
      return;
    }
    setError('');
  };

  return (
    <div className={classname}>
      <label className="InputField-input-label">
        <div>
          {label} {required && <span className="required">*</span>}
        </div>
        <div>
          {error && <span className="error-message">{error}</span>}
        </div>
      </label>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <input
          type="text"
          className={`InputField-input-field ${error ? 'error' : ''}`}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          name={name}
          disabled={disabled}
          ref={inputRef}
        />
        {parsedValue && !error && (
          <small className="parsed-amount" style={{ marginLeft: '10px', fontWeight: 'bold' }}>
            ₹ {parsedValue}/-
          </small>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default AmountField;
