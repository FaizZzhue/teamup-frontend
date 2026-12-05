import { apiRequest } from '@/lib/api-client';
import type { ResponsPaginasi } from '@/types/api';
import type { KandidatTalenta, QueryTalenta } from '@/types/auth';

export const talentaService = {
  temukan(query?: QueryTalenta) {
    return apiRequest<ResponsPaginasi<KandidatTalenta>>('/talenta', { query: query ? { ...query } : undefined });
  },
};
