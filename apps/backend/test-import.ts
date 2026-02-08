import { authorize } from './src/middleware/auth.middleware';
import { UserRole } from './src/types';

console.log('Authorize:', typeof authorize);
const middleware = authorize(UserRole.ADMIN);
console.log('Middleware:', typeof middleware);
