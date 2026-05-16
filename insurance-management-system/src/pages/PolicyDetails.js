import React from "react";

function PolicyDetails() {
  const policies = [
    {
      id: 1,
      type: "Health Insurance",
      premium: "₹10,000/year",
    },
    {
      id: 2,
      type: "Vehicle Insurance",
      premium: "₹8,000/year",
    },
    {
      id: 3,
      type: "Life Insurance",
      premium: "₹15,000/year",
    },
  ];

  return (
    <div className="card">
      <h2>Policy Details</h2>

      <table>
        <thead>
          <tr>
            <th>Policy ID</th>
            <th>Policy Type</th>
            <th>Premium</th>
          </tr>
        </thead>

        <tbody>
          {policies.map((policy) => (
            <tr key={policy.id}>
              <td>{policy.id}</td>
              <td>{policy.type}</td>
              <td>{policy.premium}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PolicyDetails;