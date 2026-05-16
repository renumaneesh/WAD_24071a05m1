import React, { useState } from "react";

function Claims() {
  const [claim, setClaim] = useState({
    policyNumber: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setClaim({
      ...claim,
      [e.target.name]: e.target.value,
    });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!claim.policyNumber) {
      newErrors.policyNumber = "Policy Number is required";
    }

    if (!claim.reason) {
      newErrors.reason = "Claim Reason is required";
    } else if (claim.reason.length < 10) {
      newErrors.reason = "Reason must be at least 10 characters long";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      alert("Claim Submitted Successfully");
    }
  };

  return (
    <div className="card">
      <h2>Claim Request</h2>

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="policyNumber"
          placeholder="Enter Policy Number"
          onChange={handleChange}
        />
        {errors.policyNumber && <span className="error">{errors.policyNumber}</span>}

        <textarea
          name="reason"
          placeholder="Enter Claim Reason"
          onChange={handleChange}
        ></textarea>
        {errors.reason && <span className="error">{errors.reason}</span>}

        <button type="submit">Submit Claim</button>
      </form>
    </div>
  );
}

export default Claims;