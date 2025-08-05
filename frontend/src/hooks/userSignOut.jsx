import toast from "react-hot-toast";
import { useAuthContext } from "./useAuthContext";

export const useSignout = () => {
    const { dispatch } = useAuthContext();
    
    const signout = () => {
        const toastId = toast.loading('Signing out...');
        
        localStorage.removeItem('user');
        localStorage.removeItem('token');

        dispatch({type: 'LOGOUT'});
        toast.success('Signout successfull', {id: toastId});
    }

    return { signout };
}