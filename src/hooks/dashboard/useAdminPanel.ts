import { useState } from 'react';
import { toast } from 'sonner';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { adminService } from '@/services/admin-service';
import { penggunaService } from '@/services/pengguna-service';
import type { Pengguna, PeranPengguna } from '@/types/auth';
import type { StatistikAdmin } from '@/types/dashboard/komunikasi';

interface AdminPanelData {
  statistik: StatistikAdmin | null;
  users: Pengguna[];
}

export function useAdminPanel() {
  const [notice, setNotice] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const query = useAsyncQuery<AdminPanelData>(
    async () => {
      const [statsRes, usersRes] = await Promise.all([adminService.ambilStatistik(), penggunaService.ambilSemua({ batas: 50 })]);
      return { statistik: statsRes.data, users: usersRes.data };
    },
    { statistik: null, users: [] },
    'admin-panel',
  );

  async function handleUbahPeran(id: string, peranBaru: PeranPengguna) {
    setUpdatingId(id);
    setNotice(null);
    query.setError(null);
    try {
      const res = await penggunaService.ubahPeran(id, peranBaru);
      query.setData((prev) => ({ ...prev, users: prev.users.map((u) => (u._id === id ? { ...u, peran: res.data.peran } : u)) }));
      const msg = `Peran ${res.data.namaLengkap} diperbarui menjadi ${res.data.peran}.`;
      setNotice(msg);
      toast.success(msg);
    } catch (err) {
      const msg = getErrorMessage(err);
      query.setError(msg);
      toast.error(msg);
    } finally {
      setUpdatingId(null);
    }
  }

  return { ...query, notice, updatingId, handleUbahPeran };
}
