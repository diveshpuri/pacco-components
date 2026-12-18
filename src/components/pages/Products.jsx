import React from 'react';

const Products = () => {
  const productList = [
    { id: 1, name: "Fuel Pump X100", description: "High-efficiency fuel pump for diesel and petrol engines." },
    { id: 2, name: "Turbocharger T-Pro", description: "Boosts engine performance with top-grade alloy." },
    { id: 3, name: "Carburetor Classic", description: "For vintage and muscle cars." },
    { id: 4, name: "Heavy Duty Clutch Kit", description: "Ideal for commercial vehicles and trucks." },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-blue-900">Our Products</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productList.map(product => (
          <div key={product.id} className="bg-white shadow-md border rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-800 mb-2">{product.name}</h3>
            <p className="text-gray-700">{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;