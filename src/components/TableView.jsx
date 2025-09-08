import React, { useState } from "react";

function TableView({ table, rows, onAdd, onDelete, onEdit }) {
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const columns = rows.length > 0 ? Object.keys(rows[0]) : ["id"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (Object.keys(form).length === 0) return;
    onAdd(table, form);
    setForm({});
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = (id) => {
    onEdit(table, id, editForm);
    setEditId(null);
    setEditForm({});
  };

  return (
    <div className="table-container">
      <h2>{table.charAt(0).toUpperCase() + table.slice(1)} Table</h2>

      {/* Add new row */}
      <div className="form">
        {columns
          .filter((col) => col !== "id")
          .map((col) => (
            <input
              key={col}
              name={col}
              placeholder={col}
              value={form[col] || ""}
              onChange={handleChange}
            />
          ))}
        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Data table */}
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col.toUpperCase()}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col}>
                  {editId === row.id ? (
                    <input
                      name={col}
                      value={editForm[col] || row[col]}
                      onChange={handleEditChange}
                    />
                  ) : (
                    row[col]
                  )}
                </td>
              ))}
              <td>
                {editId === row.id ? (
                  <button onClick={() => handleUpdate(row.id)}>Update</button>
                ) : (
                  <button onClick={() => { setEditId(row.id); setEditForm(row); }}>Edit</button>
                )}
                <button onClick={() => onDelete(table, row.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableView;
