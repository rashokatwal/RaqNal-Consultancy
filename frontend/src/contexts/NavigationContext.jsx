import { useNavigate } from "react-router-dom";
import { createContext, useContext, useRef, useCallback } from "react";

const NavigationContext = createContext();

export const NavigationProvider = ({ children }) => {
    const navigate = useNavigate();
    const navigateRef = useRef(navigate);

    // Update the ref on every render
    navigateRef.current = navigate;

    // Create completely stable callbacks that never change
    const stableNavigate = useCallback((to, options) => {
        navigateRef.current(to, options);
    }, []);

    const stableGoBack = useCallback(() => {
        navigateRef.current(-1);
    }, []);

    const stableGoForward = useCallback(() => {
        navigateRef.current(1);
    }, []);

    const stableReplace = useCallback((to, options) => {
        navigateRef.current(to, { ...options, replace: true });
    }, []);

    const stablePush = useCallback((to, options) => {
        navigateRef.current(to, { ...options, replace: false });
    }, []);

    // This value never changes between re-renders
    const stableValue = useRef({
        navigate: stableNavigate,
        goBack: stableGoBack,
        goForward: stableGoForward,
        replace: stableReplace,
        push: stablePush
    }).current;

    return (
        <NavigationContext.Provider value={stableValue}>
            {children}
        </NavigationContext.Provider>
    );
}

export const useNavigation = () => {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
};