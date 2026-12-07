import type { Pengguna } from '../auth';
import type { Kompetisi } from './kompetisi';

export type StatusAnggotaTim = 'aktif' | 'diundang' | 'keluar';
export type StatusTugas = 'belum' | 'dikerjakan' | 'selesai';

export interface AnggotaTim {
  _id: string;
  pengguna: string | Pengguna;
  peran: string;
  status: StatusAnggotaTim;
  tanggalGabung: string;
}

export interface TugasTim {
  _id: string;
  judul: string;
  deskripsi: string;
  ditugaskanKe: string | Pengguna | null;
  status: StatusTugas;
  tenggat: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Tim {
  _id: string;
  nama: string;
  deskripsi: string;
  ketua: string | Pengguna;
  anggota: AnggotaTim[];
  kompetisi: string | Kompetisi | null;
  tugas: TugasTim[];
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadTugasTim {
  judul: string;
  deskripsi?: string;
  ditugaskanKe?: string | null;
  status?: StatusTugas;
  tenggat?: string | null;
}

export interface PayloadUbahTugasTim {
  judul?: string;
  deskripsi?: string;
  ditugaskanKe?: string | null;
  status?: StatusTugas;
  tenggat?: string | null;
}
