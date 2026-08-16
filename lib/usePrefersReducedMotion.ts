"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** False on the server and first client paint so markup stays identical. */
export function usePrefersReducedMotion() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return Boolean(ready && reduced);
}
