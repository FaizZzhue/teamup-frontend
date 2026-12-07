import type { ResponsApi, ResponsPaginasi } from '../api';
import type { Pengguna } from '../auth';

export type TipeNotifikasi = 'undangan_tim' | 'status_lamaran' | 'tenggat' | 'sistem';

export interface Notifikasi {
  _id: string;
  penerima: string;
  tipe: TipeNotifikasi;
  judul: string;
  pesan: string;
  idReferensi: string | null;
  modelReferensi: string | null;
  sudahDibaca: boolean;
  createdAt: string;
}

export interface ResponsNotifikasi extends ResponsPaginasi<Notifikasi> {
  jumlahBelumDibaca: number;
}

export interface Pesan {
  _id: string;
  pengirim: string | Pengguna;
  penerima: string | Pengguna | null;
  idTim: string | { _id: string; nama: string } | null;
  isi: string;
  sudahDibaca: boolean;
  dibacaOleh: string[];
  createdAt: string;
}

export interface TargetPercakapan {
  id?: string;
  _id?: string;
  nama?: string;
  namaLengkap?: string;
  universitas?: string;
  jurusan?: string;
  spesialisasi?: string;
}

export interface TargetObrolan {
  id: string;
  label: string;
  sublabel: string;
  tipe: 'pribadi' | 'tim';
}

export interface RiwayatPercakapan {
  jenisObrolan: 'pribadi' | 'tim';
  target: TargetPercakapan;
  pesan: Pesan[];
}

export interface ResponsPercakapan extends ResponsApi<RiwayatPercakapan> {
  halaman: number;
  batas: number;
  total: number;
  totalHalaman: number;
}

export interface PayloadKirimPesan {
  idPenerima?: string;
  idTim?: string;
  isi: string;
}

export interface StatistikAdmin {
  pengguna: { total: number; mahasiswa: number; admin: number; mahasiswaTersedia: number };
  kompetisi: { total: number; aktif: number; arsip: number };
  rekrutmen: { total: number; terbuka: number; ditutup: number };
  tim: { total: number };
  kecocokan: { total: number; diterima: number };
  aktivitas: { totalNotifikasi: number; totalPesan: number };
}
