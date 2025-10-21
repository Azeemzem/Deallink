// components/Loader/DelayedFallback.tsx
import React, { useEffect, useState } from "react";

const DelayedFallback = ({ children, delay = 500 }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShow(true);
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return show ? <>{children}</> : null;
};

export default DelayedFallback;
