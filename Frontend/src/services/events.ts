
import { API_URL, authHeaders, handleJson } from "./api";

export type EventItem = {
    id: string;
    name: string;
    description?: string;
    amount: number;
    type: 'ingreso' | 'egreso';
    date: string;
};

export type EventPayload = {
    name: string;
    description?: string;
    amount: number;
    type: 'ingreso' | 'egreso';
    date: string;
};

type ListResponse = {
    code: string;
    message: string;
    data: {
        items: EventItem[];
        page: number;
        limit: number;
        total: number;
    };
};

type ItemResponse = {
    code: string;
    message: string;
    data: {event: EventItem};
};

export async function listEvents(params?: {
    page?: number;
    limit?: number;
    month?: number;
    year?: number;
    type?: 'ingreso' | 'egreso';
    sort?: 'fecha' | 'date' | 'monto' | 'amount';
    order?: 'asc' |'desc';
    min?: number;
    max?: number;
}) {
    const qs = new URLSearchParams();
    Object.entries(params || {}).forEach(([k, v]) => {
        if(v !== null) return;
        const s = String(v);
        if(s.length === 0) return; 
        qs.set(k, s);
    });

    const res = await fetch(`${API_URL}/events?${qs.toString()}`, {headers: authHeaders()});
    const data = await handleJson<ListResponse>(res);
    
    return data.data;
};

export async function getEvent(id: string) {
    const res = await fetch(`${API_URL}/events/${id}`, {headers: authHeaders()});
    const data = await handleJson<ItemResponse>(res);

    return data.data.event;
};

export async function createEvent(payload: EventPayload) {
    const res = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: {'Content-Type':'application/json', ...authHeaders()},
        body: JSON.stringify(payload),
    });
    const data = await handleJson<ItemResponse>(res);

    return data.data.event;
};

export async function updateEvent(id: string, payload: Partial<EventPayload>) {
    const res = await fetch(`${API_URL}/events/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json', ...authHeaders()},
        body: JSON.stringify(payload),
    });
    const data = await handleJson<ItemResponse>(res);

    return data.data.event;
};

export async function deleteEvent(id: string) {
    const res = await fetch(`${API_URL}/events/${id}`, {
        method: 'DELETE',
        headers: authHeaders(),
    });
    await handleJson(res);

    return true;
};
