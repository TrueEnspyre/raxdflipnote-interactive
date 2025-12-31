// IMPORTED FROM PREVIOUS PROJECT
"use client";
import { useState, useEffect, useCallback } from "react";

/**
 * Represents the possible connection states
 */
type ConnectionStatus = "online" | "offline" | "connected-no-internet";

/**
 * Network connection information
 */
type NetworkInfo = {
  status: ConnectionStatus;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
};

/**
 * Checks navigator.onLine
 */
function checkNavigatorOnLine(): boolean {
  try {
    if (typeof navigator === "undefined" || typeof navigator.onLine === "undefined") {
      return true;
    }
    return navigator.onLine;
  } catch (error) {
    console.warn("Failed to check navigator.onLine:", error);
    return true;
  }
}

/**
 * Checks for internet connectivity by attempting to fetch a small resource
 */
async function checkInternetStatus(timeoutMS: number = 5500, url: string = "https://www.google.com/favicon.ico"): Promise<ConnectionStatus> {
  if (!checkNavigatorOnLine()) {
    return "offline";
  }

  try {
    if (timeoutMS < 0 || !Number.isFinite(timeoutMS)) {
      timeoutMS = 5500;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMS);

    await fetch(url, {
      mode: "no-cors",
      signal: controller.signal,
      cache: "no-cache",
    });

    clearTimeout(timeoutId);
    return "online";
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      console.warn("Network check timed out");
    }
    return "connected-no-internet";
  }
}

/**
 * Gets network connection information
 */
function getNetworkConnectionInfo(): {
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
} {
  try {
    if (typeof navigator === "undefined") return {};

    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    if (!connection) return {};

    return {
      effectiveType: connection.effectiveType,
      downlink: typeof connection.downlink === "number" ? connection.downlink : undefined,
      rtt: typeof connection.rtt === "number" ? connection.rtt : undefined,
      saveData: typeof connection.saveData === "boolean" ? connection.saveData : undefined,
    };
  } catch (error) {
    return {};
  }
}

/**
 * Hook to monitor online/offline status
 * 
 * @param checkInterval - How often to check status in milliseconds (default: 30000)
 * @param timeoutMS - Timeout for each connectivity check (default: 5500)
 * @param url - URL to test connectivity against (default: Google favicon)
 * 
 * @example
 * const { isOnline, status, networkInfo } = useOnlineStatus();
 * 
 * if (!isOnline) {
 *   return <div>You're offline!</div>;
 * }
 */
export function useOnlineStatus(
  checkInterval: number = 30000,
  timeoutMS: number = 5500,
  url: string = "https://www.google.com/favicon.ico"
) {
  const [status, setStatus] = useState<ConnectionStatus>("online");
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);

  const checkStatus = useCallback(async () => {
    try {
      const connectionStatus = await checkInternetStatus(timeoutMS, url);
      const connectionInfo = getNetworkConnectionInfo();

      setStatus(connectionStatus);
      setNetworkInfo({
        status: connectionStatus,
        ...connectionInfo,
      });
    } catch (error) {
      console.error("Failed to check network status:", error);
      setStatus("offline");
    }
  }, [timeoutMS, url]);

  useEffect(() => {
    // Initial check
    checkStatus();

    // Set up event listeners
    const handleOnline = () => checkStatus();
    const handleOffline = () => {
      setStatus("offline");
      setNetworkInfo({ status: "offline" });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Set up periodic checking
    let intervalId: ReturnType<typeof setInterval> | undefined;
    if (checkInterval > 0) {
      intervalId = setInterval(checkStatus, checkInterval);
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [checkStatus, checkInterval]);

  return {
    isOnline: status === "online",
    isOffline: status === "offline",
    isConnectedNoInternet: status === "connected-no-internet",
    status,
    networkInfo,
  };
}