import React from "react";
import { Link } from "react-router-dom";

function LinkRow({ link, onDelete }) {
  // Format the date to be more user-friendly
  const formattedDate = link.last_clicked_at 
    ? new Date(link.last_clicked_at).toLocaleString('en-US', {
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit'
      }) 
    : "-";

  return (
    <tr>
      <td>{link.short_code}</td>
      <td className="truncate">{link.long_url}</td>
      <td>{link.total_clicks}</td>
      <td>{formattedDate}</td>
      <td>
        <button 
          onClick={() => onDelete(link.short_code)}
          className="delete-button" // Applying the futuristic delete class
        >
          Delete
        </button>
      </td>
      <td>
        <Link to={`/code/${link.short_code}`}>View Metrics</Link>
      </td>
    </tr>
  );
}
export default LinkRow;