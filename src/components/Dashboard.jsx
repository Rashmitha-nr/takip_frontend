import React, { useState } from "react";
import TableView from "./TableView";
import "./Dashboard.css";

function Dashboard() {
  const [selectedTable, setSelectedTable] = useState("client");

  // Sample data (mocked for now)
  const [data, setData] = useState({
    client: [
      { id: 1, name: "Alice", email: "alice@example.com" },
      { id: 2, name: "Bob", email: "bob@example.com" }
    ],
    manager: [{ id: 1, name: "Manager1", email: "m1@example.com" }],
    employee: [{ id: 1, name: "Emp1", email: "e1@x.com", position: "Dev" }],
    project: [{ id: 1, name: "Project A", description: "Some project" }],
    task: [{ id: 1, title: "Task 1", description: "Do something", status: "Open" }],
    feedback: [{ id: 1, comment: "Great job", rating: 5 }]
  });

  const handleAdd = (table, newRow) => {
    setData((prev) => ({
      ...prev,
      [table]: [...prev[table], { id: Date.now(), ...newRow }]
    }));
  };

  const handleDelete = (table, id) => {
    setData((prev) => ({
      ...prev,
      [table]: prev[table].filter((row) => row.id !== id)
    }));
  };

  const handleEdit = (table, id, updatedRow) => {
    setData((prev) => ({
      ...prev,
      [table]: prev[table].map((row) =>
        row.id === id ? { ...row, ...updatedRow } : row
      )
    }));
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>CEO Dashboard</h2>
        <ul>
          {Object.keys(data).map((tbl) => (
            <li
              key={tbl}
              className={selectedTable === tbl ? "active" : ""}
              onClick={() => setSelectedTable(tbl)}
            >
              {tbl.charAt(0).toUpperCase() + tbl.slice(1)}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="content">
        <TableView
          table={selectedTable}
          rows={data[selectedTable]}
          onAdd={handleAdd}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}

export default Dashboard;
