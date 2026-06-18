export function getToken() {
  return localStorage.getItem("token");
}

export function setToken(token) {
  localStorage.setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

    const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (data?.errors?.length) {
      const msg = data.errors.map((e) => `${e.field}: ${e.msg}`).join(", ");
      throw new Error(msg);
    }
    throw new Error(data.message || "Request failed");
  }

  return data;
}


export const api = {
  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    }),

  me: () => request("/api/me"),

  listEmployees: () => request("/api/employees"),

  createTimeOff: (startDate, endDate, reason) =>
    request("/api/timeoff", {
      method: "POST",
      body: { startDate, endDate, reason },
    }),

  myTimeOff: () => request("/api/timeoff/mine"),
};