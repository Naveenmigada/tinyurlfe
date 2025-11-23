import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{
        padding: "12px 0", // Reduced vertical padding
        background: "var(--background-dark)", 
        textAlign: "center",
        borderBottom: "1px solid var(--primary-color)", // Clean, sharp border
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.4)", 
        marginBottom: "20px" 
      }}>
      <Link to="/" style={{ textDecoration: 'none' }}> 
        <h1 style={{
            color: "var(--secondary-color)", 
            fontSize: "2rem", // Smaller, professional size
            margin: "0",
            textShadow: "0 0 8px rgba(0, 255, 195, 0.5)", // Subtler glow
            letterSpacing: '2px', 
            fontWeight: '900',
            transition: 'color 0.3s'
          }}>
            TinyLink
        </h1>
      </Link>
      <p style={{
          color: "var(--text-subtle)", 
          margin: "4px 0 0 0",
          fontSize: '0.8rem'
        }}>
          Fast, simple URL shortener
      </p>
    </header>
  );
}

export default Header;