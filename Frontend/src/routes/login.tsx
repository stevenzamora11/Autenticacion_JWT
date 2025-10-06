
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {useState} from 'react';
import { Paper, Title, TextInput, PasswordInput, Button, Stack, Text } from "@mantine/core";
import { loginJson } from "../services/auth";

export const Route = createFileRoute('/login')({
    component: LoginPage,
});

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('test@example.com');
    const [password, setPassword] = useState('123456');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            await loginJson(email, password);
            navigate({to: '/', replace: true});
        } catch(err: any) {
            setError(err?.message ?? 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center mt-16 px-4">
            <Paper withBorder shadow="sm" p="xl" w={420}>
                <Title order={3} mb="md">
                    Iniciar sesión
                </Title>
                <form onSubmit={handleSubmit}>
                    <Stack>
                        <TextInput
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.currentTarget.value)}
                            required
                            autoComplete="username"
                            disabled={loading}
                        />
                        <PasswordInput
                            label="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.currentTarget.value)}
                            required
                            autoComplete="current-password"
                            disabled={loading}
                        />
                        {error && (
                            <Text c="red" size="sm">
                                {error}
                            </Text>
                        )}
                        <Button type="submit" color="grape" loading={loading}>
                            Entrar
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </div>
    );
};
