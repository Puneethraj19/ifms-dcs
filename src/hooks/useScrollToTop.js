import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to scroll the window to the top on route change
 */
const useScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

export default useScrollToTop;
