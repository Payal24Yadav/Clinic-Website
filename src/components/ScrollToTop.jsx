import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // 👈 Har route change pe scroll top
  }, [pathname]);

  return null;
}

export default ScrollToTop;
