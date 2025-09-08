import React from "react";

function Sidebar({ activeTable, setActiveTable }) {
  const menu = ["client", "manager", "employee", "task", "project"];

  return (
    <div className="sidebar">
      <ul>
        {menu.map((item) => (
          <li
            key={item}
            className={activeTable === item ? "active" : ""}
            onClick={() => setActiveTable(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
