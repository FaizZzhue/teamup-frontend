import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { StatistikAdmin } from '@/types/dashboard/komunikasi';

export const adminService = {
  ambilStatistik() {
    return apiRequest<ResponsApi<StatistikAdmin>>('/admin/statistik');
  },
};
