import { io, Socket } from 'socket.io-client';
import { environment } from '../config/environment';

// Create socket instances
export const obdSocket: Socket = io(environment.obdSocket.url, environment.obdSocket.options);
export const appSocket: Socket = io(environment.appSocket.url, environment.appSocket.options);

// Log connection status for debugging
obdSocket.on('connect', () => {
  console.log('OBD Socket connected');
});

obdSocket.on('connect_error', (err) => {
  console.error('OBD Socket connection error:', err);
});

appSocket.on('connect', () => {
  console.log('App Socket connected');
});

appSocket.on('connect_error', (err) => {
  console.error('App Socket connection error:', err);
});
