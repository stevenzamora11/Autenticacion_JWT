import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { groupEventsByMonth } from '@/utils/months';
import { useState, useEffect } from 'react';
import {Tooltip, Button, TextInput, Stack, Paper, Text, Group, ActionIcon, Divider, Loader, Center, Notification} from '@mantine/core';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { useAuthGuard } from '../utils/useAuthGuard';
import { listEvents, deleteEvent, type EventItem } from '../services/events';

export const Route = createFileRoute('/')({
  component: BalancePage,
});

function BalancePage() {
  useAuthGuard();
  
  const [inputValue, setInputValue] = useState('0');
  const [balanceInitial, setBalanceInitial] = useState(0);
  const [items, setItems] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const navigate = useNavigate();

  const goToAddEvent = () => {
    navigate({ to: '/event/form/form' });
  };

  const goToEditEvent = (id: string) => {
    navigate({ to: `/event/form/${id}` });
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const data = await listEvents({sort: 'date', order: 'desc', limit: 100});
        setItems(data.items ?? []);
      } catch(e: any) {
        setErr(e?.message ?? 'Error al cargar eventos');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleCalcular = () => {
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed)) {
      setBalanceInitial(parsed);
    }
  };

  async function handleDelete(id: string) {
    try {
      await deleteEvent(id);
      setItems((prev) => prev.filter((e) => e.id !== id));
    } catch(e: any) {
      setErr(e?.message ?? 'No se pudo eliminar el evento');
    }
  };

  if(loading) return <Center mt="xl"><Loader /></Center>;
  if(err) return <Notification color="red">{err}</Notification>;

  const summary = groupEventsByMonth(items, balanceInitial);
  const totalEvents = items.length;
  const totalMonths = summary.length;

  return (
    <Stack gap="md">
      <Group justify="space-between" align="end">
        <Group align="end">
          <TextInput
            label="Dinero inicial"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.currentTarget.value)}
          />
          <Button color="grape" onClick={handleCalcular}>
            Calcular
          </Button>
        </Group>

        <Button color="grape" onClick={goToAddEvent}>
          Añadir Evento
        </Button>
      </Group>

      <Text>
        Tienes <strong>{totalEvents}</strong> eventos en <strong>{totalMonths}</strong> meses
      </Text>

      <Group wrap="wrap" gap="md">
        {summary.map((month) => (
          <Paper
            key={`${month.month}-${month.year}`}
            shadow="md"
            radius="md"
            p="md"
            withBorder
            className="bg-white dark:bg-gray-800 hover:shadow-lg transition"
            style={{ width: '300px' }}
          >
            {/* Título del mes y año */}
            <Text fw={700} mb="xs">
              {month.name} {month.year}
            </Text>
            <Divider mb="sm" />

            {month.events.map((event, index) => (
              <div key={event.id} className="mb-3">
                <Group justify="space-between" align="center">
                  <Tooltip
                    label={event.description || 'Sin descripción'}
                    withArrow
                    position="top"
                    color="dark"
                  >
                    <div>
                      <Text fw={600}>{event.name}</Text>
                      <Text size="xs" c="dimmed">
                        {dayjs(event.date).format('DD/MM/YYYY')}
                      </Text>
                    </div>
                  </Tooltip>

                  <Group align="center" gap="xs">
                    <Text c={event.type === 'ingreso' ? 'green' : 'red'}>
                      ${event.amount}
                    </Text>

                    <Tooltip label="Editar evento" withArrow>
                      <ActionIcon
                        variant="light"
                        color="blue"
                        onClick={() => goToEditEvent(event.id)}
                      >
                        <IconEdit size={16} />
                      </ActionIcon>
                    </Tooltip>

                    <Tooltip label="Eliminar evento" withArrow>
                      <ActionIcon
                        variant="light"
                        color="red"
                        onClick={() => handleDelete(event.id)}
                      >
                        <IconTrash size={16} />
                      </ActionIcon>
                    </Tooltip>

                  </Group>
                </Group>

                {/* Línea divisoria entre eventos */}
                {index !== month.events.length - 1 && <Divider my="xs" />}
              </div>
            ))}

            {/* Línea divisoria antes del resumen */}
            <Divider my="sm" />

            {/* Resumen de flujo */}
            <div className="text-sm text-gray-800 dark:text-gray-200">
              <div className="flex justify-between mb-1">
                <span className="font-bold">Ingreso</span>
                <span>${month.flow.income}</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="font-bold">Egreso</span>
                <span>${month.flow.expense}</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="font-bold">Mensual</span>
                <span>${month.flow.monthly}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Global</span>
                <span>${month.flow.global}</span>
              </div>
            </div>
          </Paper>
        ))}
      </Group>
    </Stack>
  );
}
