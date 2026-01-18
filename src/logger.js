import { createLogger, format, transports } from 'winston';

const logger = createLogger({
  level: process.env.LOG_LEVEL | 'info',
  format: format.combine(
    format.timestamp('YYYY-MM-DDTHH:mm:ss.sssZ'),
    format.errors({ stack: true }),
    format.json()
  ),
  defaultMeta: {
    service: 'code-connect',
    env: process.env.NODE_ENV | 'development'
  },
  transports: [
    new transports.Console(),
  ],
});

export default logger