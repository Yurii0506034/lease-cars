import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Цей рядок примусово перекидає скрол вгору (координати 0, 0)
    window.scrollTo(0, 0);
  }, [pathname]); // Спрацьовує кожного разу, коли змінюється шлях (адреса) сторінки

  return null;
}