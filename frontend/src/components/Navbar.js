import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">📊 Dashboard</Link>
        </li>
        <li>
          <Link to="/analyze">🔍 Analyze</Link>
        </li>
        <li>
          <Link to="/history">📜 History</Link>
        </li>
        <li>
          <Link to="/about">ℹ️ About</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
