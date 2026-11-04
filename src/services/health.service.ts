import { HealthStatus } from '@/types';
import { APP_VERSION } from '@/lib/constants';

/**
 * Service to manage application health diagnostics
 */
export class HealthService {
  private static startTime = Date.now();

  public static getHealth(): HealthStatus {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      version: APP_VERSION,
      environment: process.env.NODE_ENV || 'development',
    };
  }
}

