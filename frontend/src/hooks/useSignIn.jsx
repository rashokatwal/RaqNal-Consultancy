import { useState } from 'react';
import { useAuthContext } from './useAuthContext';
import toast from 'react-hot-toast';
import { useNavigation } from '../contexts/NavigationContext';
import guestRequestHandler from '../helpers/guestRequestHandler';

export const useSignin = () => {
    const [ error, setError ] = useState(null);
    const { dispatch } = useAuthContext();
    const { navigate } = useNavigation();

    const signin = async (email, password) => {
        setError(null);

        const toastId = toast.loading('Signing in...');

        const response = async () => {
            let response = await guestRequestHandler.post('/api/login',
                { email: email, password: password }
            )
            .then((response) => {
                localStorage.setItem('user', JSON.stringify(response.data.user));
                localStorage.setItem('token', JSON.stringify(response.data.token));
                dispatch({type: 'LOGIN', payload: response.data});
                toast.success('Login successful', {id: toastId});
                response.data.user.role == 'admin' ? navigate('/admin/dashboard') : navigate('/agent/dashboard');
            })
            .catch((error) => {
                toast.error(error.response.data.message, {id: toastId});
                setError(error.response.data.message);
            })
            return response;
        }
        response();
    }

    return { error, signin };
}