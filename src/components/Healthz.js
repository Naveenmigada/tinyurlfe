import React, { useEffect, useState } from "react";

function Healthz() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch("/healthz")
      .then(res => res.json())
      .then(setStatus)
      .catch(() => setStatus({ ok: false, version: "N/A" }));
  }, []);

  if (status === null) return <div className="dashboard-container" style={{ textAlign: 'center' }}>Checking System Health...</div>;
  
  const healthColor = status.ok ? 'var(--secondary-color)' : 'var(--error-color)';
  const healthText = status.ok ? "Operational" : "Degraded";

  return (
    <div className="dashboard-container">
      <h2 style={{ marginBottom: '30px' }}>🩺 System Status Check</h2>
      <div style={{ fontSize: '1rem', lineHeight: '2' }}>
        <p style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '10px'}}>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>Status:</strong> 
            <span style={{ color: healthColor, fontWeight: 'bold', marginLeft: '10px' }}>{healthText}</span>
        </p>
        <p>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>API Version:</strong> 
            <span style={{ color: 'var(--text-light)', marginLeft: '10px' }}>{status.version || "-"}</span>
        </p>
      </div>
    </div>
  );
}

export default Healthz;