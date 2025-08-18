import React, { useEffect, useState } from 'react';
import NodeCard from './components/NodeCard';
import { getNodes, connectWallet } from './utils/contracts';

function App() {
  const [nodes, setNodes] = useState([]);
  const [account, setAccount] = useState(null);

  useEffect(() => {
    connectWallet().then(setAccount);
    getNodes().then(setNodes);
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Proof-of-Ownership Nodes Dashboard</h1>
      <p>Connected account: {account || "Not connected"}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {nodes.map((node, i) => (
          <NodeCard key={i} node={node} />
        ))}
      </div>
    </div>
  );
}

export default App;
