import { authClient } from "./auth-client";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
let cached = { token: null, exp: 0 };

export const clearToken = () => (cached = { token: null, exp: 0 });

async function getToken() {
  if (cached.token && Date.now() < cached.exp) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) throw new Error("Not authenticated");
  cached = { token: data.token, exp: Date.now() + 5 * 60 * 1000 };
  return cached.token;
}

export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    try {
      headers.Authorization = `Bearer ${await getToken()}`;
    } catch {
      /* anonymous request */
    }
  }
  let res;
  try {
    res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Cannot reach the server. Please check your connection.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
