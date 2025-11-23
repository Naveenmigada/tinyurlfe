import React, { useState, useEffect } from "react";
import LinkRow from "./LinkRow";

function Dashboard() {
  const [links, setLinks] = useState([]);
  const [longUrl, setLongUrl] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLinks = async () => {
        try {
            const res = await fetch("/api/links");
            if (res.ok) {
                const data = await res.json();
                setLinks(data);
            }
        } catch (e) {
            console.error("Failed to fetch links:", e);
        }
    };
    fetchLinks();
  }, []);

  const handleAddLink = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ longUrl, shortCode }),
      });
      if (res.status === 409) setError("Short code already exists!");
      else if (res.ok) {
        const newLink = await res.json();
        setLinks([...links, newLink]);
        setLongUrl('');
        setShortCode('');
      } else setError("Error creating link. Check URL format.");
    } catch (err) {
      setError("Network error or server issue.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (code) => {
    try {
        await fetch(`/api/links/${code}`, { method: 'DELETE' });
        setLinks(links.filter(l => l.short_code !== code));
    } catch (e) {
        setError("Could not delete link.");
    }
  };

  return (
    <div className="dashboard-container">
      <h2 style={{ color: 'var(--secondary-color)' }}>🔗 Link Management Dashboard</h2>
      <form onSubmit={handleAddLink} className="add-link-form">
        <input
          placeholder="Long URL (e.g., https://very.long/address)"
          value={longUrl}
          onChange={e => setLongUrl(e.target.value)}
          required
        />
        <input
          placeholder="Custom Short Code (optional)"
          value={shortCode}
          onChange={e => setShortCode(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Shorten Link'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      
      {/* Table Wrapper handles overflow */}
      <div className="table-responsive">
        <table style={{
          // INLINE STYLES GUARANTEEING BORDER AND CENTERING
          border: '3px solid var(--primary-color)',
          margin: '0 auto', 
          width: '95%',
          borderCollapse: 'collapse',
          // Vertical margins are handled by the parent .table-responsive class in App.css
        }}>
          <thead>
            <tr>
              <th>Short Code</th>
              <th>Target URL</th>
              <th>Clicks</th>
              <th>Last Clicked</th>
              <th>Actions</th>
              <th>Stats</th>
            </tr>
          </thead>
          <tbody>
            {links.length ? (
              links.map(link => (
                <LinkRow key={link.short_code} link={link} onDelete={handleDelete} />
              ))
            ) : (
              <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-subtle)' }}>No links found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Dashboard;