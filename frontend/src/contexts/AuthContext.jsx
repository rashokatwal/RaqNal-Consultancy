import { createContext, useReducer, useEffect } from 'react';
import authRequestHandler from '../helpers/authRequestHandler';

export const AuthContext = createContext();

export const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return {
                // isAuthenticated: true,
                user: action.payload.user,
                token: action.payload.token
            };
        case 'LOGOUT':
            return {
                // isAuthenticated: false,
                user: null,
                token: null
            };
        case 'UPDATE_USER':
            return {
                // isAuthenticated: true,
                user: {...state.user,...action.payload},
                token: state.token
            };
        default:
            return state;
    }
}

export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        // isAuthenticated: null,
        user: null,
        token: null
    });

    useEffect(() => {
        try {
            const fetchUser = async () => {
                const response = await authRequestHandler.get('/session');
                if (response.status === 200) {
                    return response.data.user;
                }
                return null;
            }
            fetchUser().then(user => {
                if(user) {
                    console.log('Fetched user in effect:', user);
                    const token = localStorage.getItem('token');
                    dispatch({type: 'LOGIN', payload: {user, token}});
                }
                else {
                    dispatch({type: 'LOGOUT'});
                }
            });
        } catch (error) {
            console.error('Error fetching user session:', error);
            dispatch({type: 'LOGOUT'});
        }
        // console.log('Fetched user:', user);
        // const token = localStorage.getItem('token');

        // if(user) {
        //     dispatch({type: 'LOGIN', payload: {user, token}});
        // }
        // else {
        //     dispatch({type: 'LOGOUT'});
        // }
    }, [])

    return (
        <AuthContext.Provider value={{...state, dispatch}}>
            { children }
        </AuthContext.Provider>
    )
}