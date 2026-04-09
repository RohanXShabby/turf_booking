import { CorsOptions } from 'cors';

const rawFrontend = process.env.FRONTEND_URL || '*';
const allowedOrigins = rawFrontend === '*' ? ['*'] : rawFrontend.split(',').map(s => s.trim());

// In development, also allow common dev origins (Expo/dev server and local frontend IP)
if (process.env.NODE_ENV !== 'production' && !allowedOrigins.includes('*')) {
  const networkIp = process.env.HOST_IP;
  const devDefaults = [
    'http://localhost:19006',
    'http://localhost:8081',
    'http://localhost:19000',
    'http://localhost:3000' // Admin panel
  ];

  if (networkIp) {
    devDefaults.push(`http://${networkIp}:8081`);
    devDefaults.push(`http://${networkIp}:19006`);
    devDefaults.push(`http://${networkIp}:3000`);
    devDefaults.push(`http://${networkIp}:5173`); // Vite default
  }

  devDefaults.forEach((o) => {
    if (!allowedOrigins.includes(o)) allowedOrigins.push(o);
  });
}

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    
    return callback(new Error('Origin not allowed by CORS'), false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['set-cookie']
};

export const socketOptions = {
  cors: corsOptions
};

export default corsOptions;
