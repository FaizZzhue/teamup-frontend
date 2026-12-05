import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import type { Pengguna, PeranPengguna } from '@/types/auth';

interface AdminUserRoleTableProps {
  users: Pengguna[];
  adminAktifId?: string;
  updatingId: string | null;
  onUbahPeran: (id: string, peranBaru: PeranPengguna) => void;
}

export function AdminUserRoleTable({ users, adminAktifId, updatingId, onUbahPeran }: AdminUserRoleTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manajemen Peran Pengguna ({users.length})</CardTitle>
        <CardDescription>Admin dapat menaikkan atau menurunkan peran akun lain (akun sendiri tidak dapat diubah).</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="pb-2.5 pr-4 font-medium">Nama</th>
                <th className="pb-2.5 pr-4 font-medium">Email</th>
                <th className="pb-2.5 pr-4 font-medium">Universitas</th>
                <th className="pb-2.5 font-medium">Peran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => {
                const adalahSendiri = u._id === adminAktifId;
                return (
                  <tr key={u._id}>
                    <td className="py-3 pr-4 font-medium">{u.namaLengkap}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{u.email}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{u.universitas}</td>
                    <td className="py-3">
                      {adalahSendiri ? (
                        <Badge variant="accent">admin (Anda)</Badge>
                      ) : (
                        <Select aria-label={`Ubah peran ${u.namaLengkap}`} className="w-36" value={u.peran} disabled={updatingId === u._id} onChange={(e) => onUbahPeran(u._id, e.target.value as PeranPengguna)}>
                          <option value="mahasiswa">mahasiswa</option>
                          <option value="admin">admin</option>
                        </Select>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
