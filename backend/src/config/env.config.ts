import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  jwtSecret: process.env.JWT_SECRET || 'super-secret-key',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'super-secret-refresh-key',
  jwtExpiresIn: '15m',
  jwtRefreshExpiresIn: '30d',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
}));
