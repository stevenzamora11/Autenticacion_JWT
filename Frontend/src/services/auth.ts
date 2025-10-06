
import { API_URL, handleJson } from "./api";

type LoginResponse = {
    code: string;
    message: string;
    data?: {token: string; user: {email: string; role: string}};
};

export async function loginJson(email: string, password: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        credentials: 'include',
        body: JSON.stringify({email, password}),
    });

    const data = await handleJson<LoginResponse>(res);
    const token = data?.data?.token;
    if(token) localStorage.setItem('token', token);

    return data;
};

export function logoutClient() {
    localStorage.removeItem('token');
};
