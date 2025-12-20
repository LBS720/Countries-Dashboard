/** @format */

import { useEffect, useState } from "react";

export function useNetworkStatus(onChange?: (online: boolean) => void) {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      onChange?.(true);
    };
    const handleOffline = () => {
      setOnline(false);
      onChange?.(false);
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [onChange]);

  return online;
}
