import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { API_CONFIG } from '../config/api';

export const useSocket = (venueId?: string) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(API_CONFIG.BASE_URL.replace('/api/v1', ''), {
      transports: ['websocket'],
    });

    socketRef.current = socket;

    // Join venue room if venueId provided
    if (venueId) {
      socket.emit('join-venue', venueId);
    }

    return () => {
      if (venueId) {
        socket.emit('leave-venue', venueId);
      }
      socket.disconnect();
    };
  }, [venueId]);

  return socketRef.current;
};
