import { useEffect, useState, useCallback } from 'react';
import { mockState } from '../mock/mockData';

export interface WiraDashboardData {
  line: string;
  WO: string;
  Style: string;
  Item: string;
  Buyer: string;
  'Output Sewing': string;
  Good: string;
  'PQC Good': string;
  Rework: string;
  'PQC Rework': string;
  Reject: number;
  WIRA: number;
  'PQC Reject': number;
  'PQC WIRA': number;
  Balance: string;
}

export interface WiraDashboardResponse {
  success: boolean;
  data: WiraDashboardData[];
  filters?: Record<string, any>;
}

interface UseWiraDashboardWebSocketOptions {
  enabled?: boolean;
  onData?: (data: WiraDashboardResponse) => void;
  onError?: (error: Error) => void;
  reconnectInterval?: number;
}

export const useWiraDashboardWebSocket = (
  options: UseWiraDashboardWebSocketOptions = {}
) => {
  const { enabled = true, onData } = options;
  const [data, setData] = useState<WiraDashboardResponse | null>(null);
  const [isConnected, setIsConnected] = useState(enabled);

  const emitSnapshot = useCallback(() => {
    const snap = mockState.getWiraResponse() as unknown as WiraDashboardResponse;
    setData(snap);
    onData?.(snap);
  }, [onData]);

  useEffect(() => {
    if (!enabled) {
      setIsConnected(false);
      return;
    }
    setIsConnected(true);
    emitSnapshot();
  }, [enabled, emitSnapshot]);

  return {
    data,
    isConnected,
    error: null as Error | null,
    reconnect: emitSnapshot,
    disconnect: () => setIsConnected(false),
  };
};
