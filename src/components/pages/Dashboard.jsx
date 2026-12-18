import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Your Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2].map((id) => (
          <div key={id} className="border p-4 rounded shadow">
            <h3 className="text-lg font-bold">Product #{id}</h3>
            <p>Complete description of product #{id}</p>
            <Link to={`/product/${id}`} className="text-blue-600 underline mt-2 inline-block">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
