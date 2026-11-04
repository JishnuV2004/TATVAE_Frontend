import { NextResponse, connection } from 'next/server';
import { HealthService } from '@/services/health.service';
import { ApiResponse, HealthStatus } from '@/types';

export async function GET(): Promise<NextResponse<ApiResponse<HealthStatus>>> {
  await connection();
  const healthData = HealthService.getHealth();

  return NextResponse.json(
    {
      success: true,
      data: healthData,
    },
    { status: 200 }
  );
}
