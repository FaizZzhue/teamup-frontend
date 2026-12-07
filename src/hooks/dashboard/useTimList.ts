import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { timService } from '@/services/tim-service';
import type { Tim } from '@/types/dashboard/tim';

export function useTimList() {
  return useAsyncQuery<Tim[]>(
    async () => (await timService.ambilTimSaya()).data,
    [],
    'tim-saya',
  );
}
