import { createFileRoute, useParams, useNavigate } from '@tanstack/react-router';
import { EventForm } from '@/components/EventForm';
import type { EventFormType } from '@/types/event';
import { useAuthGuard } from '@/utils/useAuthGuard';
import { useEffect, useState } from 'react';
import { getEvent, updateEvent, deleteEvent } from '@/services/events';
import { Center, Loader, Notification, Group, Button } from '@mantine/core';

// Ruta para edición
export const Route = createFileRoute('/event/form/$eventId')({
    component: EditEventPage,
});

function EditEventPage() {
    useAuthGuard();
    const navigate = useNavigate();
    const { eventId } = useParams({ from: Route.id });

    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState<string | null>(null);
    const [initialValues, setInitialValues] = useState<EventFormType | null>(null);

    useEffect(() => {
        (async () => {
            setErr(null);
            setLoading(true);
            try {
                const ev = await getEvent(eventId!);
                setInitialValues({
                    name: ev.name,
                    description: ev.description ?? '',
                    amount: ev.amount,
                    date: ev.date,
                    type: ev.type,
                });
            } catch(e: any) {
                setErr(e?.message ?? 'Error al cargar evento');
            } finally {
                setLoading(false);
            }
        })();
    }, [eventId]);

    const handleUpdate = async (data: EventFormType) => {
        await updateEvent(eventId!, {
            name: data.name,
            description: data.description,
            amount: Number(data.amount),
            type: data.type,
            date: data.date,
        });
    };

    const handleDelete = async () => {
        await deleteEvent(eventId!);
        navigate({to: '/', replace: true});
    };

    if(loading) return <Center mt="xl"><Loader /></Center>;
    if(err) return <Notification color="red">{err}</Notification>;
    if(!initialValues) return <Notification color="yellow">Evento no encontrado</Notification>;

    return (
        <>
            <Group justify="end" mb="md">
                <Button color="red" variant="light" onClick={handleDelete}>
                    Eliminar
                </Button>
            </Group>

            <EventForm
            title="Editar Evento"
            onSubmit={handleUpdate}
            submitLabel="Actualizar"
            initialValues={initialValues}
            />
        </>
    );
}
