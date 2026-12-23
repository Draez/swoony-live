"use client";

import { useEffect, useRef } from "react";
import { seuraa } from "./seuraa";

/** Vieritysanimaatiot, CTA-seuranta ja puhelimen alapainike. */
export function Liike() {
  const pohja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Osiot liikkuvat kerran, kun ne tulevat näkyviin
    const osiot = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("n");
            osiot.unobserve(e.target);
          }
        }),
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-n]").forEach((el) => osiot.observe(el));

    // Alapainike näkyy, kun sivun oma painike tai lomake ei ole ruudulla
    const nakyvissa = new Set<Element>();
    const painikkeet = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? nakyvissa.add(e.target) : nakyvissa.delete(e.target)));
      pohja.current?.classList.toggle("nay", nakyvissa.size === 0);
    });
    document.querySelectorAll(".go, #mukaan, #baarit, footer").forEach((el) => painikkeet.observe(el));

    const klikkaus = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("[data-cta]")) seuraa("tuolla_cta");
    };
    document.addEventListener("click", klikkaus);

    return () => {
      osiot.disconnect();
      painikkeet.disconnect();
      document.removeEventListener("click", klikkaus);
    };
  }, []);

  return (
    <div className="pohja" ref={pohja}>
      <a href="#mukaan" data-cta>
        Haluan kuulla, missä
      </a>
    </div>
  );
}
