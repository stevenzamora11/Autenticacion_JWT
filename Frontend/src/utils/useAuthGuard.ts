
import {useEffect} from 'react';
import {useNavigate} from '@tanstack/react-router';

export function useAuthGuard() {
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem('token');
        if(!token) {
            navigate({to: '/login', replace: true});
        };
    }, [navigate]);
};
