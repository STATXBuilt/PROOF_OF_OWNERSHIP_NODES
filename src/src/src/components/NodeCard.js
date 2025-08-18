import React from 'react';

function NodeCard({ node }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <h2 className="font-semibold">Node #{node.id}</h2>
      <p>Price/hour: ${node.price}</p>
      <p>Status: {node.status}</p>
    </div>
  );
}

export default NodeCard;

