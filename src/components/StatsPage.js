import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function StatsPage() {
  const { code } = useParams();
  const [link, setLink] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/links/${code}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(setLink)
      .catch(() => setError(`Link '/api/links/${code}' not found or network error.`));
  }, [code]);

  // Use the dashboard-container for consistent styling
  if (error) return <div className="dashboard-container"><div className="error">{error}</div></div>;
  if (!link) return <div className="dashboard-container" style={{ textAlign: 'center' }}>Loading Link Metrics...</div>;

  return (
    <div className="dashboard-container">
      <h2 style={{ marginBottom: '30px' }}>📊 Metrics for Short Code: <span style={{ color: 'var(--primary-color)' }}>/{code}</span></h2>
      <div style={{ fontSize: '1rem', lineHeight: '2' }}>
        <p style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '10px'}}>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>Target URL:</strong> 
            <a href={link.long_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary-color)' }}>{link.long_url}</a>
        </p>
        <p style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '10px'}}>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>Total Clicks:</strong> 
            <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{link.total_clicks}</span>
        </p>
        <p style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '10px'}}>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>Last Clicked:</strong> 
            {link.last_clicked_at ? new Date(link.last_clicked_at).toLocaleString() : "Never"}
        </p>
        <p style={{ paddingBottom: '5px'}}>
            <strong style={{minWidth: '150px', display: 'inline-block'}}>Created At:</strong> 
            {new Date(link.created_at).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
export default StatsPage;