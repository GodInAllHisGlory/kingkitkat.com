const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(path: string, options: Object){
    const res = await fetch(`${API_URL}${path}`, {
        credentials: 'include',
        ...options
    });

    if (!res.ok){
        throw new Error(`${res.status}`);
    }

    return res;
}