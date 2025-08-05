import { createContext, useReducer, useEffect } from 'react';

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
        const user = JSON.parse(localStorage.getItem('user'));
        const token = JSON.parse(localStorage.getItem('token'));

        if(user) {
            dispatch({type: 'LOGIN', payload: {user, token}});
        }
        else {
            dispatch({type: 'LOGOUT'});
        }
    }, [])

    return (
        <AuthContext.Provider value={{...state, dispatch}}>
            { children }
        </AuthContext.Provider>
    )
}