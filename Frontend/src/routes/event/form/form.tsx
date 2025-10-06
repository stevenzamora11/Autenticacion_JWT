import { createFileRoute } from '@tanstack/react-router';
import { EventForm } from '@/components/EventForm';
import type { EventFormType } from '@/types/event';
import { useAuthGuard } from '@/utils/useAuthGuard';
import { createEvent } from '@/services/events';

// Ruta para creación
export const Route = createFileRoute('/event/form/form')({
    component: EventFormPage,
});

function EventFormPage() {
    useAuthGuard();

    const handleCreate = async (data: EventFormType) => {
        await createEvent({
            name: data.name,
            description: data.description,
            amount: Number(data.amount),
            type: data.type,
            date: data.date,
        });
    };

    return (
        <EventForm
        title="Crear Evento"
        onSubmit={handleCreate}
        submitLabel="Guardar"
        />
    );
}
