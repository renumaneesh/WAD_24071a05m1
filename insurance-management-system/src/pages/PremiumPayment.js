import React, { useState } from "react";

function PremiumPayment() {
  const [payment, setPayment] = useState({
    policyNumber: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!payment.policyNumber) {
      newErrors.policyNumber = "Policy Number is required";
    }

    if (!payment.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(payment.amount) <= 0) {
      newErrors.amount = "Amount must be greater than zero";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      alert("Premium Paid Successfully");
    }
  };

  return (
    <div className="card">
      <h2>Premium Payment</h2>

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="policyNumber"
          placeholder="Enter Policy Number"
          onChange={handleChange}
        />
        {errors.policyNumber && <span className="error">{errors.policyNumber}</span>}

        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          onChange={handleChange}
        />
        {errors.amount && <span className="error">{errors.amount}</span>}

        <button type="submit">Pay Premium</button>
      </form>
    </div>
  );
}

export default PremiumPayment;