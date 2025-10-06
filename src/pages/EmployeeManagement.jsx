import React, { useState, useEffect } from "react";
import "./EmployeeManagement.css";

function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthdate: "",
    salary: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all employees from backend
  const fetchEmployees = async () => {
    const res = await fetch("http://localhost:5050/employees");
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      // Update existing employee
      await fetch(`http://localhost:5050/employees/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setEditingId(null);
    } else {
      // Add new employee
      await fetch("http://localhost:5050/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      birthdate: "",
      salary: "",
    });
    fetchEmployees();
  };

  // Delete employee
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5050/employees/${id}`, {
      method: "DELETE",
    });
    fetchEmployees();
  };

  // Edit employee
  const handleEdit = (emp) => {
    setFormData(emp);
    setEditingId(emp.id);
  };

  return (
    <div className="employee-management-container">
      <h2>Employee List</h2>
      <table className="employee-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Birthdate</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{new Date(emp.birthdate).toLocaleDateString()}</td>
                <td>${Number(emp.salary).toLocaleString()}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(emp)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No employees found.</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>{editingId ? "Edit Employee" : "Add New Employee"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) =>
            setFormData({ ...formData, firstName: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) =>
            setFormData({ ...formData, lastName: e.target.value })
          }
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          required
        />
        <input
          type="date"
          value={formData.birthdate}
          onChange={(e) =>
            setFormData({ ...formData, birthdate: e.target.value })
          }
          required
        />
        <input
          type="number"
          placeholder="Salary"
          value={formData.salary}
          onChange={(e) =>
            setFormData({ ...formData, salary: e.target.value })
          }
          required
        />
        <button type="submit">
          {editingId ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeManagement;

