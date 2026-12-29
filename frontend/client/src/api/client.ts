import { APIError } from "./APIError";

const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(path: string, options: Object){
    const res = await fetch(`${API_URL}${path}`, {
        credentials: 'include',
        ...options
    });

if (!res.ok) {
    const data = res.headers.get("content-type")?.includes("application/json")
        ? await res.json()
        : await res.text();

    throw new APIError(res.status, data);
}

    return res;
}