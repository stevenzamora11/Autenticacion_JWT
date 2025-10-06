import { Title, ActionIcon, Container, Button, Paper } from '@mantine/core';
import { useNavigate } from '@tanstack/react-router';
import {logoutClient} from '../services/auth'
import { IconSun, IconMoon } from '@tabler/icons-react';
import { useMantineColorScheme } from '@mantine/core';
import { Link } from '@tanstack/react-router';

export function Header() {
    const { colorScheme, setColorScheme } = useMantineColorScheme();

    const toggleColorScheme = () =>
        setColorScheme(colorScheme === 'dark' ? 'light' : 'dark');

    const navigate = useNavigate();

    function onLogout() {
        logoutClient();
        navigate({to: '/login', replace: true});
    };

    return (
        <header>
            <Paper
                shadow="md"
                radius="md"
                p="md"
                withBorder
                className="bg-white dark:bg-gray-800 hover:shadow-lg dark:shadow-md transition"
            >
                <Container fluid h={50} className="px-6 flex justify-between items-center">
                    <Title order={2} className="font-extrabold">
                        <Link to="/" className="no-underline hover:underline text-black dark:text-white ">
                            Wallet<span>fy</span> 2
                        </Link>
                    </Title>

                    <ActionIcon
                        onClick={toggleColorScheme}
                        variant="default"
                        size="lg"
                        aria-label="Toggle color scheme"
                    >
                        {colorScheme === 'dark' ? (
                            <IconSun size={20} />
                        ) : (
                            <IconMoon size={20} />
                        )}
                    </ActionIcon>

                    <Button variant='default' onClick={onLogout}>
                            Cerrar sesión
                    </Button>
                </Container>
            </Paper>
        </header>
    );
}
