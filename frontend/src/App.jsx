import { useEffect, useState } from "react";
import { api, setToken, clearToken, getToken } from "./api";

function Section({ title, children }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, marginBottom: 16 }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {children}
    </div>
  );
}

export default function App() {
  const [email, setEmail] = useState("employee@test.com");
  const [password, setPassword] = useState("pass1234");

  const [me, setMe] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [requests, setRequests] = useState([]);

  const [startDate, setStartDate] = useState("2026-02-10");
  const [endDate, setEndDate] = useState("2026-02-12");
  const [reason, setReason] = useState("Family trip");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadAll() {
    setError("");
    setLoading(true);
    try {
      const meRes = await api.me();
      setMe(meRes.user);

      const empRes = await api.listEmployees();
      setEmployees(empRes.employees || []);

      const reqRes = await api.myTimeOff();
      setRequests(reqRes.requests || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (getToken()) loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.login(email, password);
      setToken(res.token);
      await loadAll();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setLoading(false);
    }
  }

  function onLogout() {
    clearToken();
    setMe(null);
    setEmployees([]);
    setRequests([]);
  }

  async function onCreateRequest(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.createTimeOff(startDate, endDate, reason);
      const reqRes = await api.myTimeOff();
      setRequests(reqRes.requests || []);
    } catch (e2) {
      setError(e2.message);
    } finally {
      setLoading(false);
    }
  }

  const loggedIn = !!me;

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui, Arial" }}>
      <h1 style={{ marginTop: 0 }}>Workforce Pro</h1>
      <p style={{ color: "#555" }}>Simple frontend to demo auth + employees + time-off workflow.</p>

      {error && (
        <div style={{ background: "#ffe7e7", border: "1px solid #ffb3b3", padding: 12, borderRadius: 8, marginBottom: 16 }}>
          <b>Error:</b> {error}
        </div>
      )}

      {!loggedIn ? (
        <Section title="Login">
          <form onSubmit={onLogin} style={{ display: "grid", gap: 10, maxWidth: 420 }}>
            <label>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }} />
            </label>
            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }} />
            </label>
            <button type="submit" disabled={loading} style={{ padding: 10 }}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <div style={{ fontSize: 14, color: "#666" }}>
              Seed users:
              <ul>
                <li>employee@test.com / pass1234</li>
                <li>admin@test.com / admin1234</li>
              </ul>
            </div>
          </form>
        </Section>
      ) : (
        <>
          <Section title="My Profile">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div><b>Name:</b> {me.name}</div>
                <div><b>Email:</b> {me.email}</div>
                <div><b>Role:</b> {me.role}</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={loadAll} disabled={loading} style={{ padding: 10 }}>
                  {loading ? "Refreshing..." : "Refresh"}
                </button>
                <button onClick={onLogout} style={{ padding: 10 }}>Logout</button>
              </div>
            </div>
          </Section>

          <Section title="Employees (read-only for employee role)">
            {employees.length === 0 ? (
              <div>No employees found.</div>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Name</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Email</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Job</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Dept</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e) => (
                    <tr key={e.id}>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{e.firstName} {e.lastName}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{e.email}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{e.jobTitle || "-"}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{e.department || "-"}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Section>

          <Section title="Request Time Off">
            <form onSubmit={onCreateRequest} style={{ display: "grid", gap: 10, maxWidth: 520 }}>
              <label>
                Start Date
                <input value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }} />
              </label>
              <label>
                End Date
                <input value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }} />
              </label>
              <label>
                Reason
                <input value={reason} onChange={(e) => setReason(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }} />
              </label>
              <button type="submit" disabled={loading} style={{ padding: 10 }}>
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </Section>

          <Section title="My Time-Off Requests">
            {requests.length === 0 ? (
              <div>No time-off requests yet.</div>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Dates</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Status</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Reason</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Manager Note</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr key={r.id}>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>
                        {r.startDate} → {r.endDate}
                      </td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{r.status}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{r.reason || "-"}</td>
                      <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{r.managerNote || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Section>
        </>
      )}
    </div>
  );
}