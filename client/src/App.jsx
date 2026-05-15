import { useState, useEffect } from "react";

const API = "http://localhost:8000/api/v1/customers";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0a1628;
    --navy-mid: #142240;
    --navy-light: #1e3358;
    --gold: #c9a84c;
    --gold-light: #e8c870;
    --gold-dim: #8a6f2e;
    --cream: #f5f0e8;
    --cream-dark: #ede6d5;
    --red: #c0392b;
    --green: #1a7a4a;
    --text-dim: #8899aa;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--navy);
    color: var(--cream);
    min-height: 100vh;
  }

  .app {
    max-width: 900px;
    margin: 0 auto;
    padding: 48px 24px;
  }

  /* Header */
  .header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 48px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--navy-light);
  }

  .header-left {}

  .bank-name {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: var(--gold);
    letter-spacing: 0.02em;
    line-height: 1;
    margin-bottom: 4px;
  }

  .bank-sub {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--text-dim);
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .status-pill {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    padding: 6px 14px;
    border-radius: 20px;
    letter-spacing: 0.08em;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .status-pill.connected {
    background: rgba(26, 122, 74, 0.15);
    color: #4caf82;
    border: 1px solid rgba(26, 122, 74, 0.3);
  }

  .status-pill.disconnected {
    background: rgba(192, 57, 43, 0.15);
    color: #e57373;
    border: 1px solid rgba(192, 57, 43, 0.3);
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  /* Form */
  .form-card {
    background: var(--navy-mid);
    border: 1px solid var(--navy-light);
    border-radius: 12px;
    padding: 28px;
    margin-bottom: 32px;
  }

  .form-title {
    font-family: 'DM Serif Display', serif;
    font-size: 18px;
    color: var(--gold-light);
    margin-bottom: 20px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr auto;
    gap: 12px;
    align-items: end;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field label {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  .field input {
    background: var(--navy);
    border: 1px solid var(--navy-light);
    border-radius: 8px;
    padding: 10px 14px;
    color: var(--cream);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }

  .field input:focus {
    border-color: var(--gold-dim);
  }

  .field input::placeholder {
    color: var(--text-dim);
  }

  .btn-primary {
    background: var(--gold);
    color: var(--navy);
    border: none;
    border-radius: 8px;
    padding: 10px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.2s, transform 0.1s;
  }

  .btn-primary:hover { background: var(--gold-light); }
  .btn-primary:active { transform: scale(0.98); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

  .error-msg {
    margin-top: 12px;
    font-size: 13px;
    color: #e57373;
    font-family: 'DM Mono', monospace;
  }

  /* Table */
  .table-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .table-title {
    font-family: 'DM Serif Display', serif;
    font-size: 18px;
    color: var(--gold-light);
  }

  .count-badge {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    background: var(--navy-light);
    color: var(--text-dim);
    padding: 4px 10px;
    border-radius: 20px;
  }

  .table-wrap {
    background: var(--navy-mid);
    border: 1px solid var(--navy-light);
    border-radius: 12px;
    overflow: hidden;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead tr {
    border-bottom: 1px solid var(--navy-light);
  }

  th {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-dim);
    padding: 14px 20px;
    text-align: left;
    font-weight: 400;
  }

  tbody tr {
    border-bottom: 1px solid rgba(30, 51, 88, 0.5);
    transition: background 0.15s;
  }

  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: rgba(30, 51, 88, 0.4); }

  td {
    padding: 14px 20px;
    font-size: 14px;
  }

  .td-id {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--text-dim);
  }

  .td-name { font-weight: 500; color: var(--cream); }

  .td-email { color: var(--gold-dim); font-size: 13px; }

  .btn-delete {
    background: transparent;
    border: 1px solid rgba(192, 57, 43, 0.3);
    color: #e57373;
    border-radius: 6px;
    padding: 5px 12px;
    font-size: 12px;
    font-family: 'DM Mono', monospace;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
  }

  .btn-delete:hover {
    background: rgba(192, 57, 43, 0.15);
    border-color: rgba(192, 57, 43, 0.5);
  }

  .empty-state {
    padding: 48px 20px;
    text-align: center;
    color: var(--text-dim);
    font-size: 14px;
  }

  .empty-icon {
    font-size: 32px;
    margin-bottom: 12px;
    opacity: 0.4;
  }

  .loading {
    padding: 48px 20px;
    text-align: center;
    color: var(--text-dim);
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.1em;
  }

  @media (max-width: 600px) {
    .form-row { grid-template-columns: 1fr; }
    .header { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
`;

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkHealth();
    fetchCustomers();
  }, []);

  async function checkHealth() {
    try {
      const res = await fetch("http://localhost:8000/health");
      const data = await res.json();
      setConnected(data.status === "connected");
    } catch {
      setConnected(false);
    }
  }

  async function fetchCustomers() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setCustomers(data);
    } catch {
      setError("Could not reach the backend.");
    } finally {
      setLoading(false);
    }
  }

  async function createCustomer(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.detail || "Failed to create customer.");
        return;
      }
      const newCustomer = await res.json();
      setCustomers((prev) => [newCustomer, ...prev]);
      setName("");
      setEmail("");
    } catch {
      setError("Could not reach the backend.");
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteCustomer(id) {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError("Failed to delete customer.");
    }
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app">

        <header className="header">
          <div className="header-left">
            <div className="bank-name">Citi Bank</div>
            <div className="bank-sub">Customer Management System</div>
          </div>
          <div className={`status-pill ${connected ? "connected" : "disconnected"}`}>
            <span className="dot" />
            {connected ? "DB Connected" : "DB Offline"}
          </div>
        </header>

        <div className="form-card">
          <div className="form-title">New Customer</div>
          <form onSubmit={createCustomer}>
            <div className="form-row">
              <div className="field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button className="btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Adding..." : "Add Customer"}
              </button>
            </div>
            {error && <div className="error-msg">{error}</div>}
          </form>
        </div>

        <div className="table-header">
          <div className="table-title">Customers</div>
          <div className="count-badge">{customers.length} total</div>
        </div>

        <div className="table-wrap">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : customers.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🏦</div>
              <div>No customers yet. Add one above.</div>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="td-id">{c.id.slice(-8)}</td>
                    <td className="td-name">{c.name}</td>
                    <td className="td-email">{c.email}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => deleteCustomer(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </>
  );
}
