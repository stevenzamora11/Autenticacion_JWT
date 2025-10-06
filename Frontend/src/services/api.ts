
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3030/api/v1';

export function authHeaders(): Record<string, string> {
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {};
    if(token) headers.Authorization = `Bearer ${token}`;
    return headers;
};

export async function handleJson<T>(res: Response): Promise<T> {
    const data = await res.json().catch(() => ({}));
    if(!res.ok) {
        const msg = (data as any)?.message || `HTTP ${res.status} ${res.statusText || 'Error'}`;
        throw new Error(msg);
    };

    return data as T;
};
