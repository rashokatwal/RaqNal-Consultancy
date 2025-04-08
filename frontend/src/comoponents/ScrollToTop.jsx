import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // wait for DOM updates before scrolling
    setTimeout(() => {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    }, 300);
  }, [pathname]);

  return null;
}

export default ScrollToTop;