import { useEffect, useState } from "react";
import { api, setToken, clearToken, getToken } from "./api";

function StatusBadge({ status }) {
  const styles = {
    approved: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    denied: "bg-red-100 text-red-700",
    active: "bg-blue-100 text-blue-700",
    inactive: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}

function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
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
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (getToken()) loadAll();
  }, []);

  async function onLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.login(email, password);
      setToken(res.token);
      await loadAll();
    } catch (err) {
      setError(err.message);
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
      setReason("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (!me) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-xl font-bold text-white">
              WP
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Workforce Pro</h1>
            <p className="mt-2 text-slate-600">
              Workforce management, employee records, and time-off approvals.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <Card title="Sign in">
            <form onSubmit={onLogin} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-800">Demo accounts</p>
              <p className="mt-2">employee@test.com / pass1234</p>
              <p>admin@test.com / admin1234</p>
            </div>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Workforce Pro</h1>
            <p className="text-sm text-slate-500">
              Employee management and time-off workflow dashboard
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadAll}
              disabled={loading}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>

            <button
              onClick={onLogout}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Profile">
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Name:</span> {me.name}</p>
              <p><span className="font-semibold">Email:</span> {me.email}</p>
              <p>
                <span className="font-semibold">Role:</span>{" "}
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {me.role}
                </span>
              </p>
            </div>
          </Card>

          <Card title="Employees">
            <p className="text-3xl font-bold text-slate-900">{employees.length}</p>
            <p className="text-sm text-slate-500">Active workforce records</p>
          </Card>

          <Card title="Time-off Requests">
            <p className="text-3xl font-bold text-slate-900">{requests.length}</p>
            <p className="text-sm text-slate-500">Requests submitted by you</p>
          </Card>
        </div>

        <Card title="Employees">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Job</th>
                  <th className="py-3 pr-4">Department</th>
                  <th className="py-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b border-slate-100">
                    <td className="py-4 pr-4 font-medium text-slate-900">
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td className="py-4 pr-4 text-slate-600">{employee.email}</td>
                    <td className="py-4 pr-4 text-slate-600">{employee.jobTitle || "-"}</td>
                    <td className="py-4 pr-4 text-slate-600">{employee.department || "-"}</td>
                    <td className="py-4 pr-4">
                      <StatusBadge status={employee.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Request Time Off">
            <form onSubmit={onCreateRequest} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Start date
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  End date
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Reason
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <button
                className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit request"}
              </button>
            </form>
          </Card>

          <Card title="My Time-Off Requests">
            <div className="space-y-3">
              {requests.length === 0 ? (
                <p className="text-sm text-slate-500">No requests yet.</p>
              ) : (
                requests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="font-medium text-slate-900">
                        {request.startDate} → {request.endDate}
                      </p>
                      <StatusBadge status={request.status} />
                    </div>
                    <p className="text-sm text-slate-600">
                      Reason: {request.reason || "-"}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Manager note: {request.managerNote || "-"}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}